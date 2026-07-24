import { Pet, Prisma } from '../../prisma/generated/prisma'

export interface PetsRepository {
  create(data: Prisma.PetUncheckedCreateInput): Promise<Pet>
  findById(id: string): Promise<Pet | null>
  findManyByCity(cidade: string): Promise<Pet[]>
  //findManyByFilters(cidade: string, filters: { key: string, value: string}[]): Promise<Pet[]>
  findManyByFilters(data: Partial<Pet>): Promise<Pet[]>
}
