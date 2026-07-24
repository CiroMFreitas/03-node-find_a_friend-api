import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { ResourceNotFoundError } from "../../../use-cases/errors/resource-not-found-error";
import { makeGetPetProfileUseCase } from "../../../use-cases/factories/make-get-pet-profile-use-case";

export async function getProfile(req: FastifyRequest, res: FastifyReply) {
    const getProfileParamsSchema = z.object({
        id: z.string().uuid()
    });

    const { id } = getProfileParamsSchema.parse(req.params);

    try {
        const getPetPRofileUseCase = makeGetPetProfileUseCase();

        const { pet } = await getPetPRofileUseCase.execute({
            petId: id
        });

        return res.status(201).send({ pet });
    } catch (err) {
        if (err instanceof ResourceNotFoundError) {
            return res.status(404).send({ message: err.message });
        }

        throw err;
    }
}