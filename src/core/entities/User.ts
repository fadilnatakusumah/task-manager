import { nanoid } from "nanoid";

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: Date;
}

export class UserFactory {
  static create(email: string, passwordHash: string): User {
    if (!email.includes("@")) {
      throw new Error("Invalid email");
    }
    if (!passwordHash || passwordHash.length < 20) {
      throw new Error("passwordHash too weak (hash required)");
    }

    return {
      id: nanoid(),
      email,
      name: email.split("@")[0],
      passwordHash,
      createdAt: new Date(),
    };
  }
}
