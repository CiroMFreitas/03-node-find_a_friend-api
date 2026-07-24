import { FastifyInstance } from 'fastify'
import { create } from './create'
import { contact } from './contact';
import { login } from './login';
import { refresh } from './refresh';

export async function orgsRoutes(app: FastifyInstance) {
    app.post("/orgs", create);
    app.post("/orgs/login", login);

    app.get("/orgs/:id/contact", contact);
    
    app.patch('/token/refresh', refresh)
}
