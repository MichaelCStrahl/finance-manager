import { useState } from 'react'
import { usePathname, useRouter, type Href } from 'expo-router'

import type { AppDrawerItem } from '@/src/shared/components/app-drawer/app-drawer'
import { getActiveNavigationKey } from '@/src/shared/components/app-navigation-menu/helpers/get-active-navigation-key'

export type AppNavigationMenuViewModel = {
  isOpen: boolean
  activeKey: string
  items: AppDrawerItem[]
  onOpen: () => void
  onClose: () => void
  onPressItem: (item: AppDrawerItem) => void
}

export const useAppNavigationMenuViewModel = (): AppNavigationMenuViewModel => {
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const items: AppDrawerItem[] = [
    {
      key: 'home',
      label: 'Início',
      href: '/',
    },
    {
      key: 'history',
      label: 'Histórico',
      href: '/history',
    },
    {
      key: 'backup',
      label: 'Backup',
      href: '/backup',
    },
  ]

  const onOpen = () => {
    setIsOpen(true)
  }

  const onClose = () => {
    setIsOpen(false)
  }

  const onPressItem = (item: AppDrawerItem) => {
    setIsOpen(false)

    if (getActiveNavigationKey(pathname) === item.key) {
      return
    }

    router.push(item.href as Href)
  }

  return {
    isOpen,
    activeKey: getActiveNavigationKey(pathname),
    items,
    onOpen,
    onClose,
    onPressItem,
  }
}
