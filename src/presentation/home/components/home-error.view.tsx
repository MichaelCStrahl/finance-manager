import { FC } from 'react'
import { StatusBar, Text, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { homeStyles } from '@/src/presentation/home/home.styles'

type HomeErrorViewProps = {
  message: string
}

export const HomeErrorView: FC<HomeErrorViewProps> = ({ message }) => {
  return (
    <View style={homeStyles.centered}>
      <StatusBar barStyle="light-content" backgroundColor={colors.header} />
      <Text style={homeStyles.errorText}>Não foi possível carregar o mês.</Text>
      <Text style={homeStyles.errorDetail}>{message}</Text>
    </View>
  )
}
