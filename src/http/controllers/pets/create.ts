import { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { makeCreatePetUseCase } from '../../../use-cases/factories/make-create-pet-use-case';

export async function create(req: FastifyRequest, res: FastifyReply) {
    const createPetBodySchema = z.object({
        nome: z.string().optional(),
        sobre: z.string().optional(),
        idade: z.enum(["FILHOTE", "ADULTO"]).optional(),
        porte: z.enum(["PEQUENO", "MEDIO", "GRANDE"]).optional(),
        energia: z.coerce.number().gte(1).lte(5).optional(),
        independencia: z.coerce.number().gte(1).lte(5).optional(),
        ambiente: z.enum(["AMPLO", "PEQUENO", "GAIOLA"]).optional(),
        cidade: z.string()
    })

    const { nome, sobre, idade, porte, energia, independencia, ambiente, cidade } = createPetBodySchema.parse(req.body);

    try {
        const createPetUseCase = makeCreatePetUseCase();
        console.log(req.user.sub)

        await createPetUseCase.execute({
            nome,
            sobre,
            idade,
            porte,
            energia,
            independencia,
            ambiente,
            cidade,
            orgId: req.user.sub
        });

        return res.status(201).send();
    } catch (err) {
        throw err;
    }
}
