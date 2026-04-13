import { Router } from "express";
import { db } from "@workspace/db";
import { activitiesTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/activities", async (req, res) => {
  const limit = Number(req.query.limit) || 20;
  const activities = await db.select().from(activitiesTable).orderBy(desc(activitiesTable.createdAt)).limit(limit);
  res.json(activities.map(a => ({
    ...a,
    createdAt: a.createdAt.toISOString(),
  })));
});

export default router;
