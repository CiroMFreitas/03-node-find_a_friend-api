import { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { makeFetchPetsByFiltersUseCase } from '../../../use-cases/factories/make-fetch-pets-by-filters-use-case';

export async function fetchByFilters(req: FastifyRequest, res: FastifyReply) {
    const fetchPetByFiltersQuerySchema = z.object({
        nome: z.string().optional(),
        sobre: z.string().optional(),
        idade: z.enum(["FILHOTE", "ADULTO"]).optional(),
        porte: z.enum(["PEQUENO", "MEDIO", "GRANDE"]).optional(),
        energia: z.coerce.number().gte(1).lte(5).optional(),
        independencia: z.coerce.number().gte(1).lte(5).optional(),
        ambiente: z.enum(["AMPLO", "PEQUENO", "GAIOLA"]).optional(),
        cidade: z.string()
    });

    const { nome, sobre, idade, porte, energia, independencia, ambiente, cidade } = fetchPetByFiltersQuerySchema.parse(req.query);

    try {
        const fetchPetsByFiltersUseCase = makeFetchPetsByFiltersUseCase();

        const { pets } = await fetchPetsByFiltersUseCase.execute({
            nome,
            sobre,
            idade,
            porte,
            energia,
            independencia,
            ambiente,
            cidade
        });

        return res.status(201).send({ pets });
    } catch (err) {
        throw err;
    }
}
