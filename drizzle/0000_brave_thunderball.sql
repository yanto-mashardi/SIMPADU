CREATE TABLE `audit` (
	`id` text PRIMARY KEY NOT NULL,
	`actor` text NOT NULL,
	`action` text NOT NULL,
	`created` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `members` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`name` text NOT NULL,
	`role` text NOT NULL,
	`scope` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `members_email_unique` ON `members` (`email`);--> statement-breakpoint
CREATE TABLE `records` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`criterion` text NOT NULL,
	`prodi` text NOT NULL,
	`pic` text NOT NULL,
	`owner` text NOT NULL,
	`status` text NOT NULL,
	`due` text NOT NULL,
	`url` text NOT NULL,
	`note` text NOT NULL,
	`updated` text NOT NULL
);
