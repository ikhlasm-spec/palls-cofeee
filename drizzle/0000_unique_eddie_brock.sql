CREATE TABLE "customers" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"nickname" text NOT NULL,
	"phone" text NOT NULL,
	"birthday" text NOT NULL,
	CONSTRAINT "customers_phone_unique" UNIQUE("phone")
);
--> statement-breakpoint
CREATE TABLE "menu_items" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"category" text NOT NULL,
	"price" integer NOT NULL,
	"temperatures" jsonb NOT NULL,
	"large_price" integer,
	"shots" boolean DEFAULT false NOT NULL,
	"color" text NOT NULL,
	"art" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "transactions" (
	"sequence" serial PRIMARY KEY NOT NULL,
	"id" text NOT NULL,
	"request_id" text NOT NULL,
	"date" text NOT NULL,
	"items" jsonb NOT NULL,
	"customer" jsonb,
	"total" integer NOT NULL,
	"method" text NOT NULL,
	"received" integer,
	"change_amount" integer,
	CONSTRAINT "transactions_id_unique" UNIQUE("id"),
	CONSTRAINT "transactions_request_id_unique" UNIQUE("request_id")
);
