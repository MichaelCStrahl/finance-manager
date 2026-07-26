import { TagsRepository } from '@/src/application/repositories/tags-repository'

export interface ListTagsUseCaseResponse {
  tags: Tag[]
}

export class ListTagsUseCase {
  constructor(private tagsRepository: TagsRepository) {}

  async execute(): Promise<ListTagsUseCaseResponse> {
    const tags = await this.tagsRepository.list()

    return { tags }
  }
}
