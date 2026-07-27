type Category = {
  id: string
  name: string
  color: string | null
  isSystem: boolean
  createdAt: string
  updatedAt: string
}

type CreateCategoryData = {
  name: string
  color?: string | null
  isSystem?: boolean
}
