import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "../../../lib/prisma";
import { app } from "../../../app";
import { hash } from "bcryptjs";

describe('GEt Pet Profile e2e', () => {
    beforeAll(async () => {
        await app.ready();

        await prisma.org.create({
            data: {
                id: "org-1",
                nome: 'John Doe & CO',
                email: 'johndoe@example.com',
                cep: "12315678",
                endereco: "Rua Sesame",
                whatsapp: "11999999999",
                senha_hash: await hash('123456', 6)
            }
        });
    });

    afterAll(async () => {
        await app.close();
    });

    it('should to be able to get Pet profile', async () => {
        const createdPet = await prisma.pet.create({
            data: {
                cidade: 'São Paulo',
                org_id: "org-1"
            }
        });

        const res = await request(app.server).get(`/pets/${createdPet.id}/profile`);

        expect(res.statusCode).toEqual(201);
        expect(res.body.pet.id).toEqual(createdPet.id);
    });
});