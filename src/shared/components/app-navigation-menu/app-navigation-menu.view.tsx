import { FC } from 'react'
import { Pressable } from 'react-native'
import { Database, History, House, Menu } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'
import { AppDrawer } from '@/src/shared/components/app-drawer/app-drawer'
import { appNavigationMenuStyles } from '@/src/shared/components/app-navigation-menu/app-navigation-menu.styles'
import type { AppNavigationMenuViewModel } from '@/src/shared/components/app-navigation-menu/use-app-navigation-menu.viewModel'

export const AppNavigationMenuView: FC<AppNavigationMenuViewModel> = ({
  isOpen,
  activeKey,
  items,
  onOpen,
  onClose,
  onPressItem,
}) => {
  const itemsWithIcons = items.map((item) => {
    if (item.key === 'history') {
      return {
        ...item,
        icon: <History size={20} color={colors.text.primary} />,
      }
    }

    if (item.key === 'backup') {
      return {
        ...item,
        icon: <Database size={20} color={colors.text.primary} />,
      }
    }

    return {
      ...item,
      icon: <House size={20} color={colors.text.primary} />,
    }
  })

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Abrir menu"
        onPress={onOpen}
        style={({ pressed }) => [
          appNavigationMenuStyles.button,
          pressed && appNavigationMenuStyles.buttonPressed,
        ]}
      >
        <Menu size={22} color={colors.text.primary} />
      </Pressable>

      <AppDrawer
        visible={isOpen}
        onClose={onClose}
        title="Menu"
        items={itemsWithIcons}
        activeKey={activeKey}
        onPressItem={onPressItem}
      />
    </>
  )
}
