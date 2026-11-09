// Usage: npm run create-admin -- admin@example.com "StrongPassword123" "Your Name"
import "dotenv/config";
import bcrypt from "bcryptjs";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { admins } from "../src/db/schema";

async function main() {
  const [email, password, name] = process.argv.slice(2);
  if (!email || !password) {
    console.error('Usage: npm run create-admin -- <email> <password> ["Name"]');
    process.exit(1);
  }
  if (password.length < 12) {
    console.error("Password must be at least 12 characters.");
    process.exit(1);
  }

  const sql = postgres(process.env.DIRECT_URL ?? process.env.DATABASE_URL!, { max: 1, prepare: false });
  const db = drizzle(sql);
  const passwordHash = await bcrypt.hash(password, 12);
  const [admin] = await db
    .insert(admins)
    .values({ email: email.toLowerCase(), passwordHash, name })
    .onConflictDoUpdate({ target: admins.email, set: { passwordHash, ...(name && { name }) } })
    .returning();
  console.log(`Admin ready: ${admin.email}`);
  await sql.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
