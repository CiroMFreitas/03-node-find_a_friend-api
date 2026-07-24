import { beforeEach, describe, expect, it } from "vitest";
import { CreatePetUseCase } from "./create-pet";
import { InMemoryPetsRepository } from "../repositories/in-memory-repository/in-memory-pets-repository";

let petsRepository: InMemoryPetsRepository;
let sut: CreatePetUseCase;

describe('Create Pet Use Case', () => {
  beforeEach(() => {
    petsRepository = new InMemoryPetsRepository();
    sut = new CreatePetUseCase(petsRepository);
  });

  it('should to create a Pet', async () => {
    const { pet } = await sut.execute({
        cidade: 'São Paulo',
        orgId: "org-1"
    });

    expect(pet.id).toEqual(expect.any(String));
  });
});