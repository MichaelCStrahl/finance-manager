CREATE TABLE `categories` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL UNIQUE,
	`color` text,
	`isSystem` integer DEFAULT false NOT NULL,
	`createdAt` text NOT NULL,
	`updatedAt` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `payment_methods` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL UNIQUE,
	`slug` text NOT NULL UNIQUE,
	`isSystem` integer DEFAULT false NOT NULL,
	`createdAt` text NOT NULL,
	`updatedAt` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `tags` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL UNIQUE,
	`isSystem` integer DEFAULT false NOT NULL,
	`createdAt` text NOT NULL,
	`updatedAt` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `incomes` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`amountCents` integer NOT NULL,
	`occurredOn` text NOT NULL,
	`recurrenceType` text NOT NULL,
	`recurrenceMonths` integer,
	`comment` text,
	`createdAt` text NOT NULL,
	`updatedAt` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `expenses` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`amountCents` integer NOT NULL,
	`occurredOn` text NOT NULL,
	`recurrenceType` text NOT NULL,
	`recurrenceMonths` integer,
	`categoryId` text NOT NULL,
	`paymentMethodId` text NOT NULL,
	`comment` text,
	`createdAt` text NOT NULL,
	`updatedAt` text NOT NULL,
	CONSTRAINT `fk_expenses_categoryId_categories_id_fk` FOREIGN KEY (`categoryId`) REFERENCES `categories`(`id`),
	CONSTRAINT `fk_expenses_paymentMethodId_payment_methods_id_fk` FOREIGN KEY (`paymentMethodId`) REFERENCES `payment_methods`(`id`)
);
--> statement-breakpoint
CREATE TABLE `expense_tags` (
	`expenseId` text NOT NULL,
	`tagId` text NOT NULL,
	CONSTRAINT `expense_tags_pk` PRIMARY KEY(`expenseId`, `tagId`),
	CONSTRAINT `fk_expense_tags_expenseId_expenses_id_fk` FOREIGN KEY (`expenseId`) REFERENCES `expenses`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_expense_tags_tagId_tags_id_fk` FOREIGN KEY (`tagId`) REFERENCES `tags`(`id`)
);
