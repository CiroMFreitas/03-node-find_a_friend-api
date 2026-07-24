import { Ambiente, Idade, Pet, Porte } from "../../prisma/generated/prisma";
import { PetsRepository } from "../repositories/pet-repository";

interface FetchPetsByFiltersUseCaseRequest {
    nome?: string;
    sobre?: string;
    idade?: Idade;
    porte?: Porte;
    energia?: number;
    independencia?: number;
    ambiente?: Ambiente;
    cidade: string;
    orgId?: string;
}

interface FetchPetsByFiltersUseCaseResponse {
    pets: Pet[];
}

export class FetchPetsByFiltersUseCase {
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
    }: FetchPetsByFiltersUseCaseRequest): Promise<FetchPetsByFiltersUseCaseResponse > {
        const pets = await this.petsRepository.findManyByFilters({
            nome,
            sobre,
            idade,
            porte,
            energia,
            independencia,
            ambiente,
            cidade
        });

        return { pets };
    }
}