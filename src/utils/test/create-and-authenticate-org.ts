
import { hash } from 'bcryptjs'
import { FastifyInstance } from 'fastify'
import request from 'supertest'
import { prisma } from '../../lib/prisma';

export async function createAndAuthenticateOrg(app: FastifyInstance) {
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

    const authResponse = await request(app.server).post('/orgs/login').send({
        email: 'johndoe@example.com',
        senha: '123456'
    });
    
    const { token } = authResponse.body;

    return {
        token
    };
}
