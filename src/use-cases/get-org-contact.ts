import { OrgsRepository } from "../repositories/org-repository";
import { ResourceNotFoundError } from "./errors/resource-not-found-error";

interface GetOrgContactUseCaseRequest {
    id: string;
}

interface GetOrgContactUseCaseResponse {
    contact: string;
}

export class GetOrgContactUseCase {
    constructor(private orgsRepository: OrgsRepository) { }

    async execute({
        id
    }: GetOrgContactUseCaseRequest): Promise<GetOrgContactUseCaseResponse> {
        const org = await this.orgsRepository.findById(id);

        if (!org) {
            throw new ResourceNotFoundError();
        }

        return {
            contact: org.whatsapp,
        };
    }
}