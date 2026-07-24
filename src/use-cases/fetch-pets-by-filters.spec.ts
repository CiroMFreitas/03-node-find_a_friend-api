import { beforeEach, describe, expect, it } from "vitest";
import { FetchPetsByFiltersUseCase } from "./fetch-pets-by-filters";
import { InMemoryPetsRepository } from "../repositories/in-memory-repository/in-memory-pets-repository";

let petsRepository: InMemoryPetsRepository;
let sut: FetchPetsByFiltersUseCase;

describe('Fetch Pets by Filters Use Case', () => {
    beforeEach(() => {
        petsRepository = new InMemoryPetsRepository();
        sut = new FetchPetsByFiltersUseCase(petsRepository);
    });

    it('should to be able to fetch pets by filter', async () => {
        await petsRepository.create({
            porte: "MEDIO",
            cidade: 'São Paulo',
            org_id: "org-1"
        })

        await petsRepository.create({
            porte: "MEDIO",
            cidade: 'Rio de Janeiro',
            org_id: "org-2"
        })
        
        await petsRepository.create({
            porte: "PEQUENO",
            cidade: 'São Paulo',
            org_id: "org-3"
        })

        const { pets } = await sut.execute({
            porte: "MEDIO",
            cidade: "São Paulo"
        });

        expect(pets).toHaveLength(1)
        expect(pets).toEqual([
            expect.objectContaining({ org_id: "org-1" })
        ]);
    });
});