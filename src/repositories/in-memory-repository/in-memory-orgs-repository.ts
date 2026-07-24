import { OrgsRepository } from "../org-repository";
import { Org, Prisma } from "../../../prisma/generated/prisma";
import { randomUUID } from "node:crypto";

export class InMemoryOrgsRepository implements OrgsRepository {
    public orgs: Org[] = [];

    async create(data: Prisma.OrgCreateInput): Promise<Org> {
        const org = {
            id: randomUUID(),
            nome: data.nome,
            email: data.email,
            cep: data.cep,
            endereco: data.endereco,
            whatsapp: data.whatsapp,
            senha_hash: data.senha_hash
        };

        this.orgs.push(org);

        return org;
    }

    async findById(id: string): Promise<Org | null> {
        const findOrg = this.orgs.find((org) => org.id == id);

        return findOrg ?? null;
    }

    async findByEmail(email: string): Promise<Org | null> {
        const findOrg = this.orgs.find((org) => org.email == email);

        return findOrg ?? null;
    }
}