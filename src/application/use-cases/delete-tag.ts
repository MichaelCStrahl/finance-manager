import { TagsRepository } from '@/src/application/repositories/tags-repository'
import { ExpensesTagsRepository } from '@/src/application/repositories/expenses-tags-repository'

export interface DeleteTagUseCaseRequest {
  id: string
}

export class DeleteTagUseCase {
  constructor(
    private tagsRepository: TagsRepository,
    private expensesTagsRepository: ExpensesTagsRepository,
  ) { }

  async execute({ id }: DeleteTagUseCaseRequest): Promise<void> {
    const existingTag = await this.tagsRepository.findById(id)

    if (!existingTag) {
      throw new Error('Tag not found.')
    }

    const expenseTags = await this.expensesTagsRepository.findManyByTagId(id)

    if (expenseTags.length > 0) {
      throw new Error('Tag is in use and cannot be deleted.')
    }

    await this.tagsRepository.delete(id)
  }
}
