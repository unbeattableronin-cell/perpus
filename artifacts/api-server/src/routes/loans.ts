import { Router } from "express";
import { db } from "@workspace/db";
import { loansTable, booksTable, membersTable, activitiesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

router.get("/loans", async (req, res) => {
  const { status, memberId } = req.query;

  const loans = await db
    .select({
      id: loansTable.id,
      bookId: loansTable.bookId,
      bookTitle: booksTable.title,
      memberId: loansTable.memberId,
      memberName: membersTable.name,
      borrowDate: loansTable.borrowDate,
      dueDate: loansTable.dueDate,
      returnDate: loansTable.returnDate,
      status: loansTable.status,
    })
    .from(loansTable)
    .leftJoin(booksTable, eq(loansTable.bookId, booksTable.id))
    .leftJoin(membersTable, eq(loansTable.memberId, membersTable.id));

  const result = loans
    .filter(l => !status || l.status === status)
    .filter(l => !memberId || l.memberId === Number(memberId))
    .map(l => ({
      ...l,
      borrowDate: l.borrowDate?.toISOString(),
      dueDate: l.dueDate?.toISOString(),
      returnDate: l.returnDate?.toISOString() ?? null,
    }));

  res.json(result);
});

router.post("/loans", async (req, res) => {
  const { bookId, memberId, dueDate } = req.body;

  const [book] = await db.select().from(booksTable).where(eq(booksTable.id, Number(bookId))).limit(1);
  if (!book || book.available < 1) {
    res.status(400).json({ message: "Buku tidak tersedia" });
    return;
  }

  const [loan] = await db.insert(loansTable).values({
    bookId: Number(bookId),
    memberId: Number(memberId),
    dueDate: new Date(dueDate),
  }).returning();

  await db.update(booksTable).set({ available: book.available - 1 }).where(eq(booksTable.id, Number(bookId)));

  const [member] = await db.select().from(membersTable).where(eq(membersTable.id, Number(memberId))).limit(1);

  await db.insert(activitiesTable).values({
    type: "borrow",
    description: `${member?.name ?? "Anggota"} meminjam: ${book.title}`,
    memberName: member?.name,
    bookTitle: book.title,
  });

  res.status(201).json({
    ...loan,
    bookTitle: book.title,
    memberName: member?.name ?? "",
    borrowDate: loan.borrowDate.toISOString(),
    dueDate: loan.dueDate.toISOString(),
    returnDate: null,
  });
});

router.post("/loans/:id/return", async (req, res) => {
  const [loan] = await db.select().from(loansTable).where(eq(loansTable.id, Number(req.params.id))).limit(1);
  if (!loan) {
    res.status(404).json({ message: "Peminjaman tidak ditemukan" });
    return;
  }

  const [updated] = await db.update(loansTable).set({
    returnDate: new Date(),
    status: "returned",
  }).where(eq(loansTable.id, loan.id)).returning();

  await db.update(booksTable).set({
    available: db.$count(booksTable, eq(booksTable.id, loan.bookId)),
  });

  const [book] = await db.select().from(booksTable).where(eq(booksTable.id, loan.bookId)).limit(1);
  const [member] = await db.select().from(membersTable).where(eq(membersTable.id, loan.memberId)).limit(1);

  if (book) {
    await db.update(booksTable).set({ available: book.available + 1 }).where(eq(booksTable.id, book.id));
  }

  await db.insert(activitiesTable).values({
    type: "return",
    description: `${member?.name ?? "Anggota"} mengembalikan: ${book?.title ?? ""}`,
    memberName: member?.name,
    bookTitle: book?.title,
  });

  res.json({
    ...updated,
    bookTitle: book?.title ?? "",
    memberName: member?.name ?? "",
    borrowDate: updated.borrowDate.toISOString(),
    dueDate: updated.dueDate.toISOString(),
    returnDate: updated.returnDate?.toISOString() ?? null,
  });
});

export default router;
