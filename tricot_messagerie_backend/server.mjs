import express from "express";
import { db } from "./db.mjs";
import authRouter from "./routes/auth.mjs";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";

const app = express();
const PgSessionStore = connectPgSimple(session);
const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret) {
  throw new Error("SESSION_SECRET is missing from .env");
}
app.use(
  session({
    name: "tricot.sid",
    secret: sessionSecret,
    store: new PgSessionStore({ pool: db, createTableIfMissing: true }),
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    },
  }),
);
app.use("/api/auth", express.json({ limit: "8kb" }), authRouter);

app.get("/api/db-test", async (req, res) => {
  try {
    const result = await db.query("SELECT current_database() AS database");
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ erreur: "Connexion à PostgreSQL impossible." });
  }
});

app.listen(3000, "127.0.0.1", () => {
  console.log("Serveur démarré sur http://127.0.0.1:3000");
});
