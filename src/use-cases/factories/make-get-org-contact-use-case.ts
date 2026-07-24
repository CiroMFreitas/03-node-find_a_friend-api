import { PrismaOrgsRepository } from '../../repositories/prisma-reposiory/prisma-orgs-repository';
import { GetOrgContactUseCase } from '../get-org-contact';

export function makeGetOrgContactUseCase() {
  const orgsRepository = new PrismaOrgsRepository();
  const getOrgContactUseCase = new GetOrgContactUseCase(orgsRepository);

  return getOrgContactUseCase;
}
