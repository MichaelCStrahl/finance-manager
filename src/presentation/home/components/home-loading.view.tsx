import { ActivityIndicator, StatusBar, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { homeStyles } from '@/src/presentation/home/home.styles'

export const HomeLoadingView = () => {
  return (
    <View style={homeStyles.centered}>
      <StatusBar barStyle="light-content" backgroundColor={colors.header} />
      <ActivityIndicator color={colors.income} />
    </View>
  )
}
