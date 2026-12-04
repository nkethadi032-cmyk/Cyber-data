CREATE TABLE "bookmarks" (
	"id" serial PRIMARY KEY,
	"user_id" text NOT NULL,
	"slug" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notes" (
	"id" serial PRIMARY KEY,
	"user_id" text NOT NULL,
	"title" text NOT NULL,
	"body" text DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "progress" (
	"id" serial PRIMARY KEY,
	"user_id" text NOT NULL,
	"slug" text NOT NULL,
	"completed_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "bookmarks_user_slug_idx" ON "bookmarks" ("user_id","slug");--> statement-breakpoint
CREATE INDEX "notes_user_idx" ON "notes" ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "progress_user_slug_idx" ON "progress" ("user_id","slug");