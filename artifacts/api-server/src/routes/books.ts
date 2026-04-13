import { Router } from "express";
import { db } from "@workspace/db";
import { booksTable, categoriesTable, activitiesTable } from "@workspace/db";
import { eq, ilike, and, sql } from "drizzle-orm";

const router = Router();

router.get("/books", async (req, res) => {
  const { search, categoryId, page = 1, limit = 20 } = req.query;
  const offset = (Number(page) - 1) * Number(limit);

  const conditions: ReturnType<typeof eq>[] = [];
  if (search) {
    conditions.push(ilike(booksTable.title, `%${search}%`) as ReturnType<typeof eq>);
  }
  if (categoryId) {
    conditions.push(eq(booksTable.categoryId, Number(categoryId)) as ReturnType<typeof eq>);
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const [books, countResult] = await Promise.all([
    db
      .select({
        id: booksTable.id,
        title: booksTable.title,
        author: booksTable.author,
        isbn: booksTable.isbn,
        categoryId: booksTable.categoryId,
        categoryName: categoriesTable.name,
        stock: booksTable.stock,
        available: booksTable.available,
        publishedYear: booksTable.publishedYear,
        description: booksTable.description,
        coverUrl: booksTable.coverUrl,
        createdAt: booksTable.createdAt,
      })
      .from(booksTable)
      .leftJoin(categoriesTable, eq(booksTable.categoryId, categoriesTable.id))
      .where(whereClause)
      .limit(Number(limit))
      .offset(offset),
    db.select({ count: sql<number>`count(*)` }).from(booksTable).where(whereClause),
  ]);

  res.json({
    books,
    total: Number(countResult[0]?.count ?? 0),
    page: Number(page),
    limit: Number(limit),
  });
});

router.post("/books", async (req, res) => {
  const { title, author, isbn, categoryId, stock, publishedYear, description, coverUrl } = req.body;
  const [book] = await db.insert(booksTable).values({
    title, author, isbn,
    categoryId: Number(categoryId),
    stock: Number(stock),
    available: Number(stock),
    publishedYear: publishedYear ? Number(publishedYear) : undefined,
    description,
    coverUrl,
  }).returning();

  await db.insert(activitiesTable).values({
    type: "new_book",
    description: `Buku baru ditambahkan: ${title}`,
    bookTitle: title,
  });

  const [full] = await db
    .select({
      id: booksTable.id,
      title: booksTable.title,
      author: booksTable.author,
      isbn: booksTable.isbn,
      categoryId: booksTable.categoryId,
      categoryName: categoriesTable.name,
      stock: booksTable.stock,
      available: booksTable.available,
      publishedYear: booksTable.publishedYear,
      description: booksTable.description,
      coverUrl: booksTable.coverUrl,
      createdAt: booksTable.createdAt,
    })
    .from(booksTable)
    .leftJoin(categoriesTable, eq(booksTable.categoryId, categoriesTable.id))
    .where(eq(booksTable.id, book!.id))
    .limit(1);

  res.status(201).json(full);
});

router.get("/books/:id", async (req, res) => {
  const [book] = await db
    .select({
      id: booksTable.id,
      title: booksTable.title,
      author: booksTable.author,
      isbn: booksTable.isbn,
      categoryId: booksTable.categoryId,
      categoryName: categoriesTable.name,
      stock: booksTable.stock,
      available: booksTable.available,
      publishedYear: booksTable.publishedYear,
      description: booksTable.description,
      coverUrl: booksTable.coverUrl,
      createdAt: booksTable.createdAt,
    })
    .from(booksTable)
    .leftJoin(categoriesTable, eq(booksTable.categoryId, categoriesTable.id))
    .where(eq(booksTable.id, Number(req.params.id)))
    .limit(1);

  if (!book) {
    res.status(404).json({ message: "Buku tidak ditemukan" });
    return;
  }
  res.json(book);
});

router.put("/books/:id", async (req, res) => {
  const { title, author, isbn, categoryId, stock, publishedYear, description, coverUrl } = req.body;
  const [book] = await db.update(booksTable).set({
    title, author, isbn,
    categoryId: Number(categoryId),
    stock: Number(stock),
    publishedYear: publishedYear ? Number(publishedYear) : undefined,
    description,
    coverUrl,
  }).where(eq(booksTable.id, Number(req.params.id))).returning();

  if (!book) {
    res.status(404).json({ message: "Buku tidak ditemukan" });
    return;
  }

  const [full] = await db
    .select({
      id: booksTable.id,
      title: booksTable.title,
      author: booksTable.author,
      isbn: booksTable.isbn,
      categoryId: booksTable.categoryId,
      categoryName: categoriesTable.name,
      stock: booksTable.stock,
      available: booksTable.available,
      publishedYear: booksTable.publishedYear,
      description: booksTable.description,
      coverUrl: booksTable.coverUrl,
      createdAt: booksTable.createdAt,
    })
    .from(booksTable)
    .leftJoin(categoriesTable, eq(booksTable.categoryId, categoriesTable.id))
    .where(eq(booksTable.id, book.id))
    .limit(1);

  res.json(full);
});

router.delete("/books/:id", async (req, res) => {
  const [book] = await db.delete(booksTable).where(eq(booksTable.id, Number(req.params.id))).returning();
  if (!book) {
    res.status(404).json({ message: "Buku tidak ditemukan" });
    return;
  }
  res.json({ message: "Buku berhasil dihapus" });
});

export default router;
