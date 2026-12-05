CREATE TABLE `plans` (
	`id` text PRIMARY KEY NOT NULL,
	`indicator_id` text NOT NULL,
	`prodi` text NOT NULL,
	`period` text NOT NULL,
	`needs` text NOT NULL,
	`aspects` text NOT NULL,
	`owner` text NOT NULL,
	`updated` text NOT NULL
);
