import { FastifyInstance } from 'fastify'
import { verifyJwt } from '../../middlewares/verify-jwt'
import { create } from './create'
import { fetchByCity } from './fetch-by-city'
import { fetchByFilters } from './fetch-by-filters'
import { getProfile } from './get-profile'

export async function petsRoutes(app: FastifyInstance) {
    app.post("/pets", { onRequest: verifyJwt }, create)

    app.get("/pets/city", fetchByCity)
    app.get("/pets/city/filters", fetchByFilters)
    app.get("/pets/:id/profile", getProfile)
}
