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
      <Text style={appBootErrorStyles.hint}>
        O menu do app não está disponível neste estado. Se você já guardou um
        backup SQLite fora do app, feche o Finance Manager, abra-o novamente
        quando possível e use Backup → Importar do dispositivo. Sem um backup
        externo, os dados deste aparelho podem não ser recuperáveis.
      </Text>
    </View>
  )
}
