
import { PetsRepository } from "../pet-repository";
import { Pet, Prisma } from "../../../prisma/generated/prisma";
import { randomUUID } from "node:crypto";

export class InMemoryPetsRepository implements PetsRepository {
    public pets: Pet[] = [];

    async create(data: Prisma.PetUncheckedCreateInput): Promise<Pet> {
        const pet = {
            id: randomUUID(),
            nome: data.nome ?? null,
            sobre: data.sobre ?? null,
            idade: data.idade ?? null,
            porte: data.porte ?? null,
            energia: data.energia ?? null,
            independencia: data.independencia ?? null,
            ambiente: data.ambiente ?? null,
            cidade: data.cidade,
            org_id: data.org_id
        };

        this.pets.push(pet);

        return pet;
    }

    async findById(id: string): Promise<Pet | null> {
        const findPet = this.pets.find((pet) => pet.id == id);

        return findPet ?? null;
    }

    async findManyByCity(cidade: string): Promise<Pet[]> {
        const foundPets = this.pets.filter((pet) => pet.cidade == cidade);

        return foundPets;
    }

    async findManyByFilters(data: Partial<Pet>): Promise<Pet[]> {
        const foundPets = this.pets.filter((pet) => {
            if(pet.cidade != data.cidade) {
                return false;
            }
            
            const objectPet = {};
            Object.assign(objectPet, pet);
            
            const objectData = {};
            Object.assign(objectData, data);

            for(const key of Object.keys(objectData)) {
                if(objectPet[key as keyof typeof objectData] != objectData[key as keyof typeof objectData]) {
                    return false;
                }

            }

            return true;
        });

        return foundPets;
    }
}