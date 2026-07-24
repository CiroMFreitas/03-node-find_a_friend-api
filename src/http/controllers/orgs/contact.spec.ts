import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../../../app";
import { hash } from 'bcryptjs';
import { prisma } from '../../../lib/prisma';

describe('Contact Org e2e', () => {
    beforeAll(async () => {
        await app.ready();
    });

    afterAll(async () => {
        await app.close();
    });

    it('should be able to get org contact', async () => {
        const org = await prisma.org.create({
            data: {
                nome: 'John Doe & CO',
                email: 'johndoe@example.com',
                cep: "12315678",
                endereco: "Rua Sesame",
                whatsapp: "11999999999",
                senha_hash: await hash('123456', 6)
            }
        });
        
        const res = await request(app.server).get(`/orgs/${org.id}/contact`).send({});

        expect(res.statusCode).toEqual(201);
        expect(res.body.contact).toEqual(org.whatsapp);
    });

    it('should not be able to get non existent org contact', async () => {
        const res = await request(app.server).post('/orgs/87019a8f-91ec-4b1e-b614-0447a4b7705e/contact').send({});

        expect(res.statusCode).toEqual(404);
    });
});