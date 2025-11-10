import { UserRepository } from "../../ports/repositories-interface";

export class SignUpUseCase {
  constructor(private readonly userRepository: UserRepository) { }

  async execute(email: string, password: string) {
    const exists = await this.userRepository.findByEmail(email);
    if (exists) throw new Error("Email already registered");

    return this.userRepository.create({ email, password, name: email.split("@")[0] });
  }
}
