import { Router } from "express";
import { db } from "@workspace/db";
import { membersTable, loansTable, activitiesTable } from "@workspace/db";
import { eq, ilike, sql } from "drizzle-orm";

const router = Router();

router.get("/members", async (req, res) => {
  const { search } = req.query;

  const members = await db
    .select({
      id: membersTable.id,
      name: membersTable.name,
      email: membersTable.email,
      phone: membersTable.phone,
      address: membersTable.address,
      memberSince: membersTable.createdAt,
      activeLoans: sql<number>`count(case when ${loansTable.status} = 'active' then 1 end)`,
    })
    .from(membersTable)
    .leftJoin(loansTable, eq(membersTable.id, loansTable.memberId))
    .groupBy(membersTable.id);

  const result = members
    .filter(m => !search || m.name.toLowerCase().includes(String(search).toLowerCase()))
    .map(m => ({
      ...m,
      memberSince: m.memberSince?.toISOString(),
      activeLoans: Number(m.activeLoans),
    }));

  res.json(result);
});

router.post("/members", async (req, res) => {
  const { name, email, phone, address } = req.body;
  const [member] = await db.insert(membersTable).values({ name, email, phone, address }).returning();

  await db.insert(activitiesTable).values({
    type: "new_member",
    description: `Anggota baru terdaftar: ${name}`,
    memberName: name,
  });

  res.status(201).json({
    ...member,
    memberSince: member.createdAt.toISOString(),
    activeLoans: 0,
  });
});

export default router;
