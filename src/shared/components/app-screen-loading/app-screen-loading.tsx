import { FC } from 'react'
import { ActivityIndicator, StatusBar, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'
import { appScreenLoadingStyles } from '@/src/shared/components/app-screen-loading/app-screen-loading.styles'

export const AppScreenLoading: FC = () => {
  return (
    <View style={appScreenLoadingStyles.container}>
      <StatusBar barStyle="light-content" />
      <ActivityIndicator color={colors.income} />
    </View>
  )
}
