import { beforeEach, describe, expect, it } from "vitest";
import { GetPetProfileUseCase } from "./get-pet-profile";
import { InMemoryPetsRepository } from "../repositories/in-memory-repository/in-memory-pets-repository";

let petsRepository: InMemoryPetsRepository;
let sut: GetPetProfileUseCase;

describe('Get Pet Profile Use Case', () => {
    beforeEach(() => {
        petsRepository = new InMemoryPetsRepository();
        sut = new GetPetProfileUseCase(petsRepository);
    });

    it('should to be able to get Pet profile', async () => {
        const createdPet = await petsRepository.create({
            cidade: 'São Paulo',
            org_id: "org-1"
        });

        const { pet } = await sut.execute({
            petId: createdPet.id
        });

        expect(pet.id).toEqual(createdPet.id);
    });
});