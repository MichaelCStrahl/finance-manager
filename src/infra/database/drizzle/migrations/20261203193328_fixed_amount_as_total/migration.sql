-- Fixed recurrence: amountCents becomes the series total (was per-installment).
-- Existing rows: total = previous installment value × months.
UPDATE `incomes` SET `amountCents` = `amountCents` * `recurrenceMonths` WHERE `recurrenceType` = 'fixed' AND `recurrenceMonths` IS NOT NULL;--> statement-breakpoint
UPDATE `expenses` SET `amountCents` = `amountCents` * `recurrenceMonths` WHERE `recurrenceType` = 'fixed' AND `recurrenceMonths` IS NOT NULL;
