import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { app } from "../../../app";
import { createAndAuthenticateOrg } from '../../../utils/test/create-and-authenticate-org';

describe('Create Pet e2e', () => {
    beforeAll(async () => {
        await app.ready();
    });

    afterAll(async () => {
        await app.close();
    });

    it('should to create a Pet', async () => {
        const { token } = await createAndAuthenticateOrg(app);

        const res = await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                cidade: 'São Paulo'
            });

        expect(res.statusCode).toEqual(201);
    });
});