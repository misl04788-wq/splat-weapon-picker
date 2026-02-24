import { createClient } from "@libsql/client";
import "dotenv/config";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const statements = [
  `CREATE TABLE IF NOT EXISTS splat_user (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nickname TEXT NOT NULL UNIQUE,
    passwordHash TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS splat_user_weapon (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    weaponName TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES splat_user(id) ON DELETE CASCADE,
    UNIQUE(userId, weaponName)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_splat_user_weapon_userId ON splat_user_weapon(userId)`,
];

for (const sql of statements) {
  console.log("Running:", sql.slice(0, 60) + "...");
  await client.execute(sql);
}

console.log("Done! Tables created on Turso.");
