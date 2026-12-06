import { Router } from "express";
import { createUser } from "../users.mjs";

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

export default router;
