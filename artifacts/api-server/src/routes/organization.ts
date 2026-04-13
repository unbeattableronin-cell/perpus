import { Router } from "express";
import { db } from "@workspace/db";
import { organizationTable } from "@workspace/db";

const router = Router();

router.get("/organization", async (req, res) => {
  const members = await db.select().from(organizationTable);
  res.json({ members });
});

export default router;
