import { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { makeFetchPetsByCityUseCase } from '../../../use-cases/factories/make-fetch-pets-by-city-use-case';

export async function fetchByCity(req: FastifyRequest, res: FastifyReply) {
    const fetchPetByCityQuerySchema = z.object({
        cidade: z.string()
    })

    const { cidade } = fetchPetByCityQuerySchema.parse(req.query);

    try {
        const fetchPetsByCityUseCase = makeFetchPetsByCityUseCase();

        const { pets } = await fetchPetsByCityUseCase.execute({
            cidade
        });

        return res.status(201).send({ pets });
    } catch (err) {
        throw err;
    }
}
