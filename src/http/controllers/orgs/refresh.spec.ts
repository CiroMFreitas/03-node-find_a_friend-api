import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { app } from '../../../app';

describe('Refresh Token (e2e)', () => {
    beforeAll(async () => {
        await app.ready();
    })

    afterAll(async () => {
        await app.close();
    })

    it('should be able to refresh a token', async () => {
        await request(app.server).post('/orgs').send({
            nome: 'John Doe & CO',
            email: 'johndoe@example.com',
            cep: "12315678",
            endereco: "Rua Sesame",
            whatsapp: "11999999999",
            senha: '123456'
        });

        const authResponse = await request(app.server).post("/orgs/login").send({
            email: "johndoe@example.com",
            senha: "123456"
        });

        const cookies = authResponse.get('Set-Cookie');

        const response = await request(app.server)
            .patch('/token/refresh')
            .set('Cookie', cookies ?? [""])
            .send();

        expect(response.status).toEqual(200);
        expect(response.body).toEqual({
            token: expect.any(String),
        });
        expect(response.get('Set-Cookie')).toEqual([
            expect.stringContaining('refreshToken='),
        ]);
    })
})
