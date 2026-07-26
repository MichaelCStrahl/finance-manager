type Tag = {
  id: string
  name: string
  isSystem: boolean
  createdAt: string
  updatedAt: string
}

type CreateTagData = {
  name: string
  isSystem?: boolean
}
