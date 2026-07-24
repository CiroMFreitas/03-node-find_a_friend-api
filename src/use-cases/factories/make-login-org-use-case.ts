import { PrismaOrgsRepository } from '../../repositories/prisma-reposiory/prisma-orgs-repository';
import { LoginOrgUseCase } from '../login-org';

export function makeLoginOrgUseCase() {
  const orgsRepository = new PrismaOrgsRepository();
  const loginOrgUseCase = new LoginOrgUseCase(orgsRepository);

  return loginOrgUseCase;
}
