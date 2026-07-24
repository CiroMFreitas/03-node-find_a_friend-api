import { hash } from "bcryptjs"
import { Org } from "../../prisma/generated/prisma"
import EmailAlreadyInUseError from "./errors/email-already-in-use-error"
import { OrgsRepository } from "../repositories/org-repository"

interface CreateOrgUseCaseRequest {
    nome: string;
    email: string;
    cep: string;
    endereco: string;
    whatsapp: string;
    senha: string;
}

interface CreateOrgUseCaseResponse {
    org: Org;
}

export class CreateOrgUseCase {
    constructor(private orgsRepository: OrgsRepository) { }

    async execute({
        nome,
        email,
        cep,
        endereco,
        whatsapp,
        senha
    }: CreateOrgUseCaseRequest): Promise<CreateOrgUseCaseResponse> {
        const senha_hash = await hash(senha, 6);

        const orgWithSameEmail = await this.orgsRepository.findByEmail(email);

        if (orgWithSameEmail) {
            throw new EmailAlreadyInUseError();
        }

        const org = await this.orgsRepository.create({
            nome,
            email,
            cep,
            endereco,
            whatsapp,
            senha_hash
        });

        return {
            org
        };
    }
}