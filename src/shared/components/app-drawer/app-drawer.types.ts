import type { ReactNode } from 'react'

export type AppDrawerItem = {
  key: string
  label: string
  href: string
  icon?: ReactNode
}
