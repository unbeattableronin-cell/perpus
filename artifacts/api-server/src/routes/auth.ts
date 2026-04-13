import { Router } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

const SESSION_COOKIE = "session_user_id";

router.post("/auth/login", async (req, res) => {
  const { email, password, rememberMe } = req.body;
  if (!email || !password) {
    res.status(400).json({ message: "Email dan password diperlukan" });
    return;
  }

  const users = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
  const user = users[0];

  if (!user || user.password !== password) {
    res.status(401).json({ message: "Email atau password salah" });
    return;
  }

  const maxAge = rememberMe ? 7 * 24 * 60 * 60 * 1000 : undefined;
  res.cookie(SESSION_COOKIE, String(user.id), {
    httpOnly: true,
    maxAge,
    sameSite: "lax",
  });

  res.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    message: "Login berhasil",
  });
});

router.post("/auth/logout", (req, res) => {
  res.clearCookie(SESSION_COOKIE);
  res.json({ message: "Logout berhasil" });
});

router.get("/auth/me", async (req, res) => {
  const userId = req.cookies?.[SESSION_COOKIE];
  if (!userId) {
    res.status(401).json({ message: "Tidak terautentikasi" });
    return;
  }

  const users = await db.select().from(usersTable).where(eq(usersTable.id, Number(userId))).limit(1);
  const user = users[0];

  if (!user) {
    res.status(401).json({ message: "Sesi tidak valid" });
    return;
  }

  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
});

export default router;
