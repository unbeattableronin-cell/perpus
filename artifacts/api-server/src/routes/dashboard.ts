import { Router } from "express";
import { db } from "@workspace/db";
import { booksTable, membersTable, loansTable, categoriesTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";

const router = Router();

router.get("/dashboard/stats", async (req, res) => {
  const [booksResult] = await db.select({ count: sql<number>`count(*)` }).from(booksTable);
  const [membersResult] = await db.select({ count: sql<number>`count(*)` }).from(membersTable);
  const [activeLoansResult] = await db.select({ count: sql<number>`count(*)` }).from(loansTable).where(eq(loansTable.status, "active"));
  const [overdueLoansResult] = await db.select({ count: sql<number>`count(*)` }).from(loansTable).where(eq(loansTable.status, "overdue"));
  const [categoriesResult] = await db.select({ count: sql<number>`count(*)` }).from(categoriesTable);
  const [availableResult] = await db.select({ total: sql<number>`sum(available)` }).from(booksTable);

  res.json({
    totalBooks: Number(booksResult?.count ?? 0),
    totalMembers: Number(membersResult?.count ?? 0),
    activeLoans: Number(activeLoansResult?.count ?? 0),
    overdueLoans: Number(overdueLoansResult?.count ?? 0),
    totalCategories: Number(categoriesResult?.count ?? 0),
    booksAvailable: Number(availableResult?.total ?? 0),
  });
});

export default router;
