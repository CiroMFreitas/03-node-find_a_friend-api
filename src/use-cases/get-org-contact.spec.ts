import { hash } from 'bcryptjs';
import { expect, describe, it, beforeEach } from 'vitest';
import { InMemoryOrgsRepository } from '../repositories/in-memory-repository/in-memory-orgs-repository';
import { GetOrgContactUseCase } from './get-org-contact';
import { ResourceNotFoundError } from './errors/resource-not-found-error';

let orgsRepository: InMemoryOrgsRepository;
let sut: GetOrgContactUseCase;

describe('Create Org Use Case', () => {
    beforeEach(() => {
        orgsRepository = new InMemoryOrgsRepository();
        sut = new GetOrgContactUseCase(orgsRepository);
    });

    it('should be able to get Org contact', async () => {
        const createdOrg = await orgsRepository.create({
            nome: 'John Doe & CO',
            email: 'johndoe@example.com',
            cep: "12315678",
            endereco: "Rua Sesame",
            whatsapp: "11999999999",
            senha_hash: await hash('123456', 6)
        });

        const { contact } = await sut.execute({
            id: createdOrg.id
        });

        expect(contact).toEqual(createdOrg.whatsapp);
    });

    it('should not be able to get contact for non existent org', async () => {
        await expect(sut.execute({
                id: "user-1"
            })
        ).rejects.toBeInstanceOf(ResourceNotFoundError);
    });
});
