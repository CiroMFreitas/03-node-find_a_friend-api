import { Pet, Prisma } from '../../../prisma/generated/prisma';
import { prisma } from '../../lib/prisma';
import { PetsRepository } from '../pet-repository';

export class PrismaPetsRepository implements PetsRepository {
    async create(data: Prisma.PetUncheckedCreateInput) {
        const pet = await prisma.pet.create({
            data
        });

        return pet;
    }

    async findById(id: string) {
        const pet = await prisma.pet.findUnique({
            where: {
                id
            }
        });

        return pet;
    }

    async findManyByCity(cidade: string): Promise<Pet[]> {
        const pets = await prisma.pet.findMany({
            where: {
                cidade
            }
        });

        return pets;
    }

    async findManyByFilters(data: Partial<Pet>): Promise<Pet[]> {
        const pets = await prisma.pet.findMany({
            where: {
                ...data
            }
        });

        return pets;
    }
}
