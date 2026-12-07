CREATE TABLE `user_backups` (
	`id` text PRIMARY KEY NOT NULL,
	`type` text NOT NULL,
	`createdAt` text NOT NULL,
	`fileName` text NOT NULL,
	`relativePath` text NOT NULL,
	`sizeBytes` integer NOT NULL,
	`appVersion` text NOT NULL,
	`status` text NOT NULL
);
