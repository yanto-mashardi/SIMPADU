CREATE TABLE `contexts` (
	`id` text PRIMARY KEY NOT NULL,
	`prodi` text NOT NULL,
	`period` text NOT NULL,
	`content` text NOT NULL,
	`updated` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `evaluations` (
	`id` text PRIMARY KEY NOT NULL,
	`indicator_id` text NOT NULL,
	`prodi` text NOT NULL,
	`period` text NOT NULL,
	`target` text NOT NULL,
	`actual` text NOT NULL,
	`analysis` text NOT NULL,
	`cause` text NOT NULL,
	`action` text NOT NULL,
	`pic` text NOT NULL,
	`due` text NOT NULL,
	`status` text NOT NULL,
	`owner` text NOT NULL,
	`reviewer` text NOT NULL,
	`updated` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `evidences` (
	`id` text PRIMARY KEY NOT NULL,
	`type` text NOT NULL,
	`title` text NOT NULL,
	`scope` text NOT NULL,
	`period` text NOT NULL,
	`url` text NOT NULL,
	`version` text NOT NULL,
	`valid_until` text NOT NULL,
	`description` text NOT NULL,
	`status` text NOT NULL,
	`owner` text NOT NULL,
	`assigned_to` text NOT NULL,
	`assigned_role` text NOT NULL,
	`due` text NOT NULL,
	`updated` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `mappings` (
	`id` text PRIMARY KEY NOT NULL,
	`evidence_id` text NOT NULL,
	`indicator_id` text NOT NULL,
	`prodi` text NOT NULL,
	`period` text NOT NULL,
	`locator` text NOT NULL,
	`rationale` text NOT NULL,
	`status` text NOT NULL,
	`reviewer` text NOT NULL,
	`note` text NOT NULL,
	`updated` text NOT NULL,
	FOREIGN KEY (`evidence_id`) REFERENCES `evidences`(`id`) ON UPDATE no action ON DELETE no action
);
