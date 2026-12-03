CREATE TABLE `career_workspaces` (
	`id` varchar(64) NOT NULL,
	`payload` json NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `career_workspaces_id` PRIMARY KEY(`id`)
);
