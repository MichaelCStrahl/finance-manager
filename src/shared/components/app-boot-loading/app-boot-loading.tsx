import { FC } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { appBootLoadingStyles } from '@/src/shared/components/app-boot-loading/app-boot-loading.styles'

export const AppBootLoading: FC = () => {
  return (
    <View style={appBootLoadingStyles.screen}>
      <ActivityIndicator color={colors.income} />
    </View>
  )
}
