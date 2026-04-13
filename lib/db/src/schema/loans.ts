import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { booksTable } from "./books";
import { membersTable } from "./members";

export const loansTable = pgTable("loans", {
  id: serial("id").primaryKey(),
  bookId: integer("book_id").references(() => booksTable.id).notNull(),
  memberId: integer("member_id").references(() => membersTable.id).notNull(),
  borrowDate: timestamp("borrow_date").defaultNow().notNull(),
  dueDate: timestamp("due_date").notNull(),
  returnDate: timestamp("return_date"),
  status: text("status", { enum: ["active", "returned", "overdue"] }).notNull().default("active"),
});

export const insertLoanSchema = createInsertSchema(loansTable).omit({ id: true, borrowDate: true, returnDate: true, status: true });
export type InsertLoan = z.infer<typeof insertLoanSchema>;
export type Loan = typeof loansTable.$inferSelect;
