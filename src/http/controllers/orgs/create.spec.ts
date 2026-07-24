import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from '../../../app';

describe('Create Org e2e', () => {
    beforeAll(async () => {
        await app.ready();
    });

    afterAll(async () => {
        await app.close();
    });

    it('should be able to create org', async () => {
        const res = await request(app.server).post('/orgs').send({
            nome: 'John Doe & CO',
            email: 'johndoe@example.com',
            cep: "12315678",
            endereco: "Rua Sesame",
            whatsapp: "11999999999",
            senha: '123456'
        });

        expect(res.statusCode).toEqual(201);
    });

    it('should not be able to create orgs with duplicated email', async () => {
        const email = 'johndoe@example.com';

        await request(app.server).post('/orgs').send({
            nome: 'John Doe & CO',
            email,
            cep: "12315678",
            endereco: "Rua Sesame",
            whatsapp: "11999999999",
            senha: '123456'
        });

        const res = await request(app.server).post('/orgs').send({
            nome: 'John Doe & CO',
            email,
            cep: "12315678",
            endereco: "Rua Sesame",
            whatsapp: "11999999999",
            senha: '123456'
        });

        expect(res.statusCode).toEqual(409);
    });
});