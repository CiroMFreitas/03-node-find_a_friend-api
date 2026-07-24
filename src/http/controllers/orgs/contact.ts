import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { ResourceNotFoundError } from "../../../use-cases/errors/resource-not-found-error";
import { makeGetOrgContactUseCase } from "../../../use-cases/factories/make-get-org-contact-use-case";

export async function contact(req: FastifyRequest, res: FastifyReply) {
    const contactParamsSchema = z.object({
        id: z.string().uuid()
    });

    const { id } = contactParamsSchema.parse(req.params);

    try {
        const getOrgContactUseCase = makeGetOrgContactUseCase();

        const { contact } = await getOrgContactUseCase.execute({
            id
        });

        return res.status(201).send({ contact });
    } catch (err) {
        if (err instanceof ResourceNotFoundError) {
            return res.status(404).send({ message: err.message });
        }

        throw err;
    }
}