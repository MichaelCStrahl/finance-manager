import { ActivityIndicator, StatusBar, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { homeLoadingStyles } from '@/src/presentation/home/components/home-loading/home-loading.styles'

export const HomeLoadingView = () => {
  return (
    <View style={homeLoadingStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.header} />
      <ActivityIndicator color={colors.income} />
    </View>
  )
}
