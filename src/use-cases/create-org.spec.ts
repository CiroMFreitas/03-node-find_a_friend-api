import { compare } from 'bcryptjs';
import { expect, describe, it, beforeEach } from 'vitest';
import { InMemoryOrgsRepository } from '../repositories/in-memory-repository/in-memory-orgs-repository';
import { CreateOrgUseCase } from './create-org';
import EmailAlreadyInUseError from './errors/email-already-in-use-error';

let orgsRepository: InMemoryOrgsRepository;
let sut: CreateOrgUseCase;

describe('Create Org Use Case', () => {
    beforeEach(() => {
        orgsRepository = new InMemoryOrgsRepository();
        sut = new CreateOrgUseCase(orgsRepository);
    });

    it('should to create Org', async () => {
        const { org } = await sut.execute({
            nome: 'John Doe & CO',
            email: 'johndoe@example.com',
            cep: "12315678",
            endereco: "Rua Sesame",
            whatsapp: "11999999999",
            senha: '123456'
        });

        expect(org.id).toEqual(expect.any(String));
    });

    it('should hash org password upon creation', async () => {
        const { org } = await sut.execute({
            nome: 'John Doe & CO',
            email: 'johndoe@example.com',
            cep: "12315678",
            endereco: "Rua Sesame",
            whatsapp: "11999999999",
            senha: '123456'
        });

        const isPasswordCorrectlyHashed = await compare(
            '123456',
            org.senha_hash,
        );

        expect(isPasswordCorrectlyHashed).toBe(true);
    });

    it('should not be able to create with same email twice', async () => {
        const email = 'johndoe@example.com';

        await sut.execute({
            nome: 'John Doe & CO',
            email,
            cep: "12315678",
            endereco: "Rua Sesame",
            whatsapp: "11999999999",
            senha: '123456'
        });

        await expect(() =>
            sut.execute({
                nome: 'John Doe & CO',
                email,
                cep: "12315678",
                endereco: "Rua Sesame",
                whatsapp: "11999999999",
                senha: '123456'
            })
        ).rejects.toBeInstanceOf(EmailAlreadyInUseError);
    });
});
