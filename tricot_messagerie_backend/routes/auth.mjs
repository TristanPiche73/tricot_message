import { Router } from "express";
import { createUser, findUser } from "../users.mjs";
import { verifyPassword } from "../passwordHash.mjs";

const router = Router();

router.post("/register", async (req, res) => {
  const { firstName, lastName, email, username, password } = req.body ?? {};

  const fields = [firstName, lastName, email, username, password];

  if (fields.some((value) => typeof value !== "string" || !value.trim())) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const user = await createUser({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email,
      username: username.trim(),
      password,
    });
    return res.status(201).json(user);
  } catch (error) {
    if (error.code === "23505") {
      return res
        .status(409)
        .json({ error: "An account with these details already exists." });
    }
    return res.status(500).json({ error: "Unable to create the account" });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};

  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password.trim()
  ) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    const user = await findUser(email);

    if (!user || !(await verifyPassword(user.password_hash, password))) {
      return res.status(401).json({ error: "invalid email or password" });
    }

    return res.status(200).json({ id: user.id, username: user.username });
  } catch {
    return res.status(500).json({ error: "Unable to verifiy credentials." });
  }
});

export default router;
