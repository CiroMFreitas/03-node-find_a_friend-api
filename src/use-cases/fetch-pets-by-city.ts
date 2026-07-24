import { Pet } from "../../prisma/generated/prisma";
import { PetsRepository } from "../repositories/pet-repository";

interface FetchPetsByCityUseCaseRequest {
    cidade: string;
}

interface FetchPetsByCityUseCaseResponse {
    pets: Pet[];
}

export class FetchPetsByCityUseCase {
    constructor(private petsRepository: PetsRepository) { }

    async execute({
        cidade
    }: FetchPetsByCityUseCaseRequest): Promise<FetchPetsByCityUseCaseResponse > {
        const pets = await this.petsRepository.findManyByCity(cidade);

        return { pets };
    }
}