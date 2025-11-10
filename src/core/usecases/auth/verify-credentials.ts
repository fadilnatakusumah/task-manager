import { compare } from "bcrypt";
import { UserRepository } from "../../ports/repositories-interface";


export class VerifyCredentialsUseCase {
  constructor(private readonly userRepository: UserRepository) { }

  async execute(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) throw new Error("User not found");

    const ok = await compare(password, user.passwordHash);
    if (!ok) throw new Error("Invalid password");

    return user;
  }
}
