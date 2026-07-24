import { Ambiente, Idade, Pet, Porte } from "../../prisma/generated/prisma";
import { PetsRepository } from "../repositories/pet-repository";

interface CreatePetUseCaseRequest {
    nome?: string;
    sobre?: string;
    idade?: Idade;
    porte?: Porte;
    energia?: number;
    independencia?: number;
    ambiente?: Ambiente;
    cidade: string;
    orgId: string;
}

interface CreatePetUseCaseResponse {
    pet: Pet;
}

export class CreatePetUseCase {
    constructor(private petsRepository: PetsRepository) { }

    async execute({
        nome,
        sobre,
        idade,
        porte,
        energia,
        independencia,
        ambiente,
        cidade,
        orgId
    }: CreatePetUseCaseRequest): Promise<CreatePetUseCaseResponse > {
        const pet = await this.petsRepository.create({
            nome,
            sobre,
            idade,
            porte,
            energia,
            independencia,
            ambiente,
            cidade,
            org_id: orgId
        });

        return { pet };
    }
}