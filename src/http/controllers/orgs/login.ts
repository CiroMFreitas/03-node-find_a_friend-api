import { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { makeLoginOrgUseCase } from '../../../use-cases/factories/make-login-org-use-case';
import InvalidCredentialsError from '../../../use-cases/errors/invalid-credentials-error';

export async function login(
    req: FastifyRequest,
    res: FastifyReply
) {
    const authenticateBodySchema = z.object({
        email: z.string().email(),
        senha: z.string().min(6)
    });

    const { email, senha } = authenticateBodySchema.parse(req.body);

    try {
        const loginOrgUseCase = makeLoginOrgUseCase();

        const { org } = await loginOrgUseCase.execute({
            email,
            senha
        })

        const token = await res.jwtSign(
            {},
            {
                sign: {
                    sub: org.id
                }
            }
        )

        const refreshToken = await res.jwtSign(
            {},
            {
                sign: {
                    sub: org.id,
                    expiresIn: '7d'
                }
            }
        )

        return res
            .setCookie('refreshToken', refreshToken, {
                path: '/',
                secure: true,
                sameSite: true,
                httpOnly: true,
            })
            .status(200)
            .send({
                token
            })
    } catch (err) {
        if (err instanceof InvalidCredentialsError) {
            return res.status(400).send({ message: err.message })
        }

        throw err
    }
}
