import { Migration } from '@mikro-orm/migrations';

export class Migration20260414001701 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table "recipe" add column "user_id" int null;`);
    this.addSql(`alter table "recipe" add constraint "recipe_user_id_foreign" foreign key ("user_id") references "user" ("id") on update cascade on delete set null;`);

    this.addSql(`alter table "location" add column "user_id" int null;`);
    this.addSql(`alter table "location" add constraint "location_user_id_foreign" foreign key ("user_id") references "user" ("id") on update cascade on delete set null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "location" drop constraint "location_user_id_foreign";`);

    this.addSql(`alter table "recipe" drop constraint "recipe_user_id_foreign";`);

    this.addSql(`alter table "location" drop column "user_id";`);

    this.addSql(`alter table "recipe" drop column "user_id";`);
  }

}
