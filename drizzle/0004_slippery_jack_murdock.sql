ALTER TABLE `evidences` ADD `template_code` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `evidences` ADD `template_version` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `evidences` ADD `template_checklist` text DEFAULT '[]' NOT NULL;--> statement-breakpoint
ALTER TABLE `evidences` ADD `template_reviewed_by` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `evidences` ADD `template_reviewed_at` text DEFAULT '' NOT NULL;