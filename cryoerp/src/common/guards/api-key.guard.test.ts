import { Test, TestingModule } from "@nestjs/testing";
import { ApiKeyGuard } from "./api-key.guard";
import { ConfigService } from "@nestjs/config";


describe('ApiKeyGuard', () => {
    let guard: ApiKeyGuard;
    const mockConfigService = {
        get: jest.fn(),
    };

    const mockReflector = {
        get: jest.fn(),
    };

    const mockExecutionContext = {
        switchToHttp: jest.fn().mockReturnThis(),
        getRequest: jest.fn().mockReturnValue({
            headers: {
                'x-api-key': 'test-api-key',
            },
        }),
        getHandler: jest.fn(),
        getClass: jest.fn(),
    };


    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ApiKeyGuard,
                {
                    provide: ConfigService,
                    useValue: mockConfigService,
                },
            ],
        }).compile();
        guard = module.get<ApiKeyGuard>(ApiKeyGuard);
    });

    it('should be defined', () => {
        expect(guard).toBeDefined();
    });

     it('should return truefor routes markerd as public (reflector returns true)', () => {
        mockReflector.get.mockReturnValue(true);
        const result = guard.canActivate(mockExecutionContext);
        expect(result).toBe(true);
    });

    it("returns true when a valid api key is provided", () => {
        mockConfigService.get.mockReturnValue('test-api-key');
        mockReflector.get.mockReturnValue(false);
        const result = guard.canActivate(mockExecutionContext);
        expect(result).toBe(true);
    });

    it("Throws UnauthorizedException when no API key header is present", () => {
        mockConfigService.get.mockReturnValue('test-api-key');
        mockReflector.get.mockReturnValue(false);
        mockExecutionContext.getRequest.mockReturnValue({
            headers: {},
        });
        expect(() => guard.canActivate(mockExecutionContext)).toThrow('Unauthorized');
    });

    it("Throws UnauthorizedException when an invalid API key is provided", () => {
        mockConfigService.get.mockReturnValue('test-api-key');
        mockReflector.get.mockReturnValue(false);
        mockExecutionContext.getRequest.mockReturnValue({
            headers: {
                'x-api-key': 'invalid-api-key',
            },
        });
        expect(() => guard.canActivate(mockExecutionContext)).toThrow('Unauthorized');
    });

    it("returns true when the second key in the comma separtated list matches", () => {
        mockConfigService.get.mockReturnValue('test-api-key, another-key');
        mockReflector.get.mockReturnValue(false);
        mockExecutionContext.getRequest.mockReturnValue({
            headers: {
                'x-api-key': 'another-key',
            },
        });
        const result = guard.canActivate(mockExecutionContext);
        expect(result).toBe(true);
    });

});