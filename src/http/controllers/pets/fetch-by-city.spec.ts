import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../../../app";
import { prisma } from '../../../lib/prisma';
import { hash } from 'bcryptjs';

describe('Fetch Pets by City e2e', () => {
    beforeAll(async () => {
        await app.ready();

        await prisma.org.createMany({
            data: [
                {
                    id: "org-1",
                    nome: 'John Doe & CO',
                    email: 'johndoe@example.com',
                    cep: "12315678",
                    endereco: "Rua Sesame",
                    whatsapp: "11999999999",
                    senha_hash: await hash('123456', 6)
                },
                {
                    id: "org-2",
                    nome: 'John Doe & CO',
                    email: 'johndorf@example.com',
                    cep: "12315678",
                    endereco: "Rua Sesame",
                    whatsapp: "11999999999",
                    senha_hash: await hash('123456', 6)
                },
                {
                    id: "org-3",
                    nome: 'John Doe & CO',
                    email: 'johnduh@example.com',
                    cep: "12315678",
                    endereco: "Rua Sesame",
                    whatsapp: "11999999999",
                    senha_hash: await hash('123456', 6)
                }

            ]
        });
    });

    afterAll(async () => {
        await app.close();
    });

    it('should be able to fetch Pets by city', async () => {
        await prisma.pet.createMany({
            data: [
                {
                    cidade: "São Paulo",
                    org_id: "org-1"
                },
                {
                    cidade: "São Paulo",
                    org_id: "org-2"
                },
                {
                    cidade: "Rio de Janeiro",
                    org_id: "org-3"
                }

            ]
        });

        const res = await request(app.server)
            .get('/pets/city')
            .query({
                cidade: "São Paulo"
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body.pets).toHaveLength(2)
        expect(res.body.pets).toEqual([
            expect.objectContaining({ org_id: "org-1" }),
            expect.objectContaining({ org_id: "org-2" })
        ]);
    });
});