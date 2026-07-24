import { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { makeCreateOrgUseCase } from '../../../use-cases/factories/make-create-org-use-case';
import EmailAlreadyInUseError from '../../../use-cases/errors/email-already-in-use-error';

export async function create(req: FastifyRequest, res: FastifyReply) {
    const createOrgBodySchema = z.object({
        nome: z.string(),
        email: z.string().email(),
        cep: z.string(),
        endereco: z.string(),
        whatsapp: z.string(),
        senha: z.string().min(6)
    });

    const { nome, email, cep, endereco, whatsapp, senha } = createOrgBodySchema.parse(req.body);

    try {
        const createOrgUseCase = makeCreateOrgUseCase();

        await createOrgUseCase.execute({
            nome,
            email,
            cep,
            endereco,
            whatsapp,
            senha
        });

        return res.status(201).send();
    } catch (err) {
        if (err instanceof EmailAlreadyInUseError) {
            return res.status(409).send({ message: err.message });
        }

        throw err;
    }
}
