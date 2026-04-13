import { Router } from "express";
import { db } from "@workspace/db";
import { categoriesTable, booksTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";

const router = Router();

router.get("/categories", async (req, res) => {
  const categories = await db
    .select({
      id: categoriesTable.id,
      name: categoriesTable.name,
      description: categoriesTable.description,
      bookCount: sql<number>`count(${booksTable.id})`,
    })
    .from(categoriesTable)
    .leftJoin(booksTable, eq(categoriesTable.id, booksTable.categoryId))
    .groupBy(categoriesTable.id);

  res.json(categories.map(c => ({ ...c, bookCount: Number(c.bookCount) })));
});

router.post("/categories", async (req, res) => {
  const { name, description } = req.body;
  const [category] = await db.insert(categoriesTable).values({ name, description }).returning();
  res.status(201).json({ ...category, bookCount: 0 });
});

export default router;
