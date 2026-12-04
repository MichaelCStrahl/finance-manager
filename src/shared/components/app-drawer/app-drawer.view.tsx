import { FC } from 'react'
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { appDrawerStyles } from '@/src/shared/components/app-drawer/app-drawer.styles'
import type { AppDrawerViewModel } from '@/src/shared/components/app-drawer/use-app-drawer.viewModel'

export const AppDrawerView: FC<AppDrawerViewModel> = ({
  visible,
  onClose,
  title,
  items,
  activeKey,
  onPressItem,
  panelPaddingTop,
  panelTranslateX,
  backdropOpacity,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={appDrawerStyles.backdropRoot}>
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            appDrawerStyles.backdropDim,
            { opacity: backdropOpacity },
          ]}
        />

        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Fechar menu"
        />

        <View style={appDrawerStyles.panelContainer} pointerEvents="box-none">
          <Animated.View
            style={[
              appDrawerStyles.panel,
              {
                paddingTop: panelPaddingTop,
                transform: [{ translateX: panelTranslateX }],
              },
            ]}
          >
            <Text style={appDrawerStyles.title}>{title}</Text>

            {items.map((item) => {
              const isActive = item.key === activeKey

              return (
                <Pressable
                  key={item.key}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isActive }}
                  onPress={() => onPressItem(item)}
                  style={({ pressed }) => [
                    appDrawerStyles.item,
                    isActive && appDrawerStyles.itemActive,
                    pressed && appDrawerStyles.itemPressed,
                  ]}
                >
                  {item.icon}
                  <Text
                    style={[
                      appDrawerStyles.itemLabel,
                      isActive && appDrawerStyles.itemLabelActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              )
            })}
          </Animated.View>
        </View>
      </View>
    </Modal>
  )
}
