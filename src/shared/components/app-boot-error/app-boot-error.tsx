import { FC } from 'react'
import { Text, View } from 'react-native'

import { appBootErrorStyles } from '@/src/shared/components/app-boot-error/app-boot-error.styles'

type AppBootErrorProps = {
  message: string
}

export const AppBootError: FC<AppBootErrorProps> = ({ message }) => {
  return (
    <View style={appBootErrorStyles.screen}>
      <Text style={appBootErrorStyles.title}>
        Falha ao iniciar o banco de dados.
      </Text>
      <Text style={appBootErrorStyles.message}>{message}</Text>
    </View>
  )
}
