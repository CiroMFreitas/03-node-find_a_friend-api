import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../../../app";
import { prisma } from "../../../lib/prisma";
import { hash } from 'bcryptjs';

describe('Login Org e2e', () => {
    beforeAll(async () => {
        await app.ready();
    });

    afterAll(async () => {
        await app.close();
    });

    it('should be able to login', async () => {
        await prisma.org.create({
            data: {
                nome: 'John Doe & CO',
                email: 'johndoe@example.com',
                cep: "12315678",
                endereco: "Rua Sesame",
                whatsapp: "11999999999",
                senha_hash: await hash('123456', 6)
            }
        });

        const res = await request(app.server).post("/orgs/login").send({
            email: "johndoe@example.com",
            senha: "123456"
        });

        expect(res.status).toEqual(200);
        expect(res.body).toEqual({
            token: expect.any(String),
        });
    });

    it('should not be able to login with wrong email', async () => {
        const res = await request(app.server).post("/orgs/login").send({
            email: "johndorf@example.com",
            senha: "123456"
        });

        expect(res.status).toEqual(400);

    });

    it('should not be able to login with wrong password', async () => {
        const res = await request(app.server).post("/orgs/login").send({
            email: "johndoe@example.com",
            senha: "654321"
        });

        expect(res.status).toEqual(400);
    });
});