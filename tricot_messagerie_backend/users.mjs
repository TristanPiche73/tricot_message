import { db } from "./db.mjs";
import { passwordHash } from "./passwordHash.mjs";

export async function createUser({
  firstName,
  lastName,
  email,
  username,
  password,
}) {
  const hash = await passwordHash(password);

  const { rows } = await db.query(
    `INSERT INTO public.utilisateur (
        nom_utilisateur,
        prenom_utilisateur,
        courriel_utilisateur,
        username_utilisateur,
        password_utilisateur,
        date_creation_utilisateur
        )
        VALUES ($1, $2, $3, $4, $5, now())
        RETURNING id_utilisateur AS id, username_utilisateur AS username`,
    [lastName, firstName, email.trim().toLowerCase(), username, hash],
  );

  return rows[0];
}
