import { TagsRepository } from '@/src/application/repositories/tags-repository'

export interface CreateTagUseCaseRequest {
  name: string
}

export interface CreateTagUseCaseResponse {
  tag: Tag
}

export class CreateTagUseCase {
  constructor(private tagsRepository: TagsRepository) {}

  async execute({
    name,
  }: CreateTagUseCaseRequest): Promise<CreateTagUseCaseResponse> {
    const trimmedName = name.trim()

    if (!trimmedName) {
      throw new Error('Tag name is required.')
    }

    const existingTag = await this.tagsRepository.findByName(trimmedName)

    if (existingTag) {
      throw new Error('Tag name already exists.')
    }

    const tag = await this.tagsRepository.create({
      name: trimmedName,
    })

    return { tag }
  }
}
