// src/adapters/db/drizzle/task-repository.drizzle.ts
import { User } from "@/src/core/entities/User";
import { UserRepository } from "@/src/core/ports/TaskRepository";
import { eq, getTableColumns } from "drizzle-orm";
import { nanoid } from "nanoid";
import bcrypt from "bcrypt";
import { db } from "../drizzle/client"; // your drizzle client
import { users } from "../drizzle/schema"; // drizzle table defs

export class DrizzleUserRepository implements UserRepository {
  constructor(private readonly client = db) { }

  async create({ email, password, name }: { email: string, password: string, name: string }): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);

    const [user] = await this.client.insert(users).values({
      id: nanoid(),
      name: name || email.split("@")[0],
      email,
      passwordHash: hashedPassword,
      createdAt: new Date(),
    }).returning();
    const { passwordHash, ...rest } = user;
    return rest as User;
  }



  async findByEmail(email: string): Promise<User | null> {
    const { passwordHash, ...rest } = getTableColumns(users);
    const [user] = await this.client.select(rest).from(users).where(eq(users.email, email)).limit(1);
    return user as User || null;
  }
}
