import argon2 from "argon2";

export function passwordHash(password) {
  return argon2.hash(password);
}
