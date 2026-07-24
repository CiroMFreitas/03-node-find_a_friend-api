import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryOrgsRepository } from "../repositories/in-memory-repository/in-memory-orgs-repository";
import { LoginOrgUseCase } from "./login-org";
import { hash } from "bcryptjs";
import InvalidCredentialsError from "./errors/invalid-credentials-error";

let orgsRepository: InMemoryOrgsRepository;
let sut: LoginOrgUseCase;

describe('Login Org Use Case', () => {
	beforeEach(() => {
		orgsRepository = new InMemoryOrgsRepository();
		sut = new LoginOrgUseCase(orgsRepository);
	});

	it('should be able to login', async () => {
		await orgsRepository.create({
			nome: 'John Doe & CO',
			email: 'johndoe@example.com',
			cep: "12315678",
			endereco: "Rua Sesame",
			whatsapp: "11999999999",
			senha_hash: await hash('123456', 6),
		});

		const { org } = await sut.execute({
			email: 'johndoe@example.com',
			senha: '123456',
		});

		expect(org.id).toEqual(expect.any(String));
	});

	it('should not be able to login with wrong email', async () => {
		await expect(() =>
			sut.execute({
				email: 'johndoe@example.com',
				senha: '123456',
			}),
		).rejects.toBeInstanceOf(InvalidCredentialsError);
	});

	it('should not be able to login with wrong password', async () => {
		await orgsRepository.create({
			nome: 'John Doe & CO',
			email: 'johndoe@example.com',
			cep: "12315678",
			endereco: "Rua Sesame",
			whatsapp: "11999999999",
			senha_hash: await hash('123456', 6),
		});

		await expect(() =>
			sut.execute({
				email: 'johndoe@example.com',
				senha: '123123',
			}),
		).rejects.toBeInstanceOf(InvalidCredentialsError);
	});
});