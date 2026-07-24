import { PrismaPetsRepository } from '../../repositories/prisma-reposiory/prisma-pets-repository';
import { FetchPetsByFiltersUseCase } from '../fetch-pets-by-filters';

export function makeFetchPetsByFiltersUseCase() {
  const petsRepository = new PrismaPetsRepository();
  const fetchPetsByFiltersUseCase = new FetchPetsByFiltersUseCase(petsRepository);

  return fetchPetsByFiltersUseCase;
}
