import express from "express";
import { db } from "./db.mjs";
import authRouter from "./routes/auth.mjs";

const app = express();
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
