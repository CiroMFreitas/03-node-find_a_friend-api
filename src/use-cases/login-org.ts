import { compare } from "bcryptjs";
import { Org } from "../../prisma/generated/prisma"
import { OrgsRepository } from "../repositories/org-repository";
import InvalidCredentialsError from "./errors/invalid-credentials-error";

interface LoginOrgUseCaseRequest {
  email: string;
  senha: string;
}

interface LoginOrgUseCaseResponse {
  org: Org;
}

export class LoginOrgUseCase {
  constructor(private orgsRepository: OrgsRepository) { }

  async execute({
    email,
    senha
  }: LoginOrgUseCaseRequest): Promise<LoginOrgUseCaseResponse> {
    const org = await this.orgsRepository.findByEmail(email);

    if (!org) {
      throw new InvalidCredentialsError();
    }

    const doestPasswordMatches = await compare(senha, org.senha_hash)

    if (!doestPasswordMatches) {
      throw new InvalidCredentialsError();
    }

    return {
      org
    };
  }
}