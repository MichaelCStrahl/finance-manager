import { FC } from 'react'
import { StatusBar, Text, View } from 'react-native'

import { appScreenErrorStyles } from '@/src/shared/components/app-screen-error/app-screen-error.styles'

type AppScreenErrorProps = {
  title: string
  message: string
}

export const AppScreenError: FC<AppScreenErrorProps> = ({ title, message }) => {
  return (
    <View style={appScreenErrorStyles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={appScreenErrorStyles.message}>{title}</Text>
      <Text style={appScreenErrorStyles.detail}>{message}</Text>
    </View>
  )
}
