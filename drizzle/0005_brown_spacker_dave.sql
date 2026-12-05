CREATE TABLE `activity_history` (
	`id` text PRIMARY KEY NOT NULL,
	`activity_id` text NOT NULL,
	`payload` text NOT NULL,
	FOREIGN KEY (`activity_id`) REFERENCES `work_activities`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `evadi_archives` (
	`id` text PRIMARY KEY NOT NULL,
	`payload` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `indicator_configs` (
	`id` text PRIMARY KEY NOT NULL,
	`payload` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `semester_assessments` (
	`id` text PRIMARY KEY NOT NULL,
	`payload` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `semester_contexts` (
	`id` text PRIMARY KEY NOT NULL,
	`payload` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `work_activities` (
	`id` text PRIMARY KEY NOT NULL,
	`payload` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `work_assignments` (
	`id` text PRIMARY KEY NOT NULL,
	`payload` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `work_revision` (
	`id` text PRIMARY KEY NOT NULL,
	`revision` text DEFAULT '0' NOT NULL,
	`nonce` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
INSERT INTO work_revision(id,revision,nonce) VALUES('main','0','');
--> statement-breakpoint
CREATE TRIGGER evadi_archive_no_update BEFORE UPDATE ON evadi_archives BEGIN SELECT RAISE(ABORT,'Arsip evadi bersifat tetap'); END;
--> statement-breakpoint
CREATE TRIGGER evadi_archive_no_delete BEFORE DELETE ON evadi_archives BEGIN SELECT RAISE(ABORT,'Arsip evadi bersifat tetap'); END;
--> statement-breakpoint
CREATE TRIGGER activity_history_no_update BEFORE UPDATE ON activity_history BEGIN SELECT RAISE(ABORT,'Riwayat kegiatan bersifat tetap'); END;
--> statement-breakpoint
CREATE TRIGGER activity_history_no_delete BEFORE DELETE ON activity_history BEGIN SELECT RAISE(ABORT,'Riwayat kegiatan bersifat tetap'); END;
