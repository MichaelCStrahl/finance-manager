import { FC } from 'react'
import { StatusBar, Text, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { homeErrorStyles } from '@/src/presentation/home/components/home-error/home-error.styles'

type HomeErrorViewProps = {
  message: string
}

export const HomeErrorView: FC<HomeErrorViewProps> = ({ message }) => {
  return (
    <View style={homeErrorStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.header} />
      <Text style={homeErrorStyles.message}>Não foi possível carregar o mês.</Text>
      <Text style={homeErrorStyles.detail}>{message}</Text>
    </View>
  )
}
