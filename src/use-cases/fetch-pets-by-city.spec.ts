import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryPetsRepository } from "../repositories/in-memory-repository/in-memory-pets-repository";
import { FetchPetsByCityUseCase } from "./fetch-pets-by-city";

let petsRepository: InMemoryPetsRepository;
let sut: FetchPetsByCityUseCase;

describe('Fetch Pet by City Use Case', () => {
    beforeEach(() => {
        petsRepository = new InMemoryPetsRepository();
        sut = new FetchPetsByCityUseCase(petsRepository);
    });

    it('should to be able to fetch pets by city', async () => {
        await petsRepository.create({
            cidade: "São Paulo",
            org_id: "org-1"
        });

        await petsRepository.create({
            cidade: "São Paulo",
            org_id: "org-2"
        });

        await petsRepository.create({
            cidade: "Rio de Janeiro",
            org_id: "org-3"
        });

        const { pets } = await sut.execute({
            cidade: 'São Paulo'
        });

        expect(pets).toHaveLength(2)
        expect(pets).toEqual([
            expect.objectContaining({ org_id: "org-1" }),
            expect.objectContaining({ org_id: "org-2" })
        ]);
    });
});