import { FC, type ReactNode } from 'react'
import { Text, View } from 'react-native'
import { Inbox } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'
import { AppButton } from '@/src/shared/components/app-button/app-button'

import { appEmptyStateStyles } from '@/src/shared/components/app-empty-state/app-empty-state.styles'

type AppEmptyStateProps = {
  title: string
  description: string
  actionTitle?: string
  onPressAction?: () => void
  icon?: ReactNode
}

export const AppEmptyState: FC<AppEmptyStateProps> = ({
  title,
  description,
  actionTitle,
  onPressAction,
  icon,
}) => {
  const showAction = actionTitle != null && onPressAction != null

  return (
    <View style={appEmptyStateStyles.container}>
      <View style={appEmptyStateStyles.iconWrap}>
        {icon ?? <Inbox size={24} color={colors.text.muted} />}
      </View>

      <Text style={appEmptyStateStyles.title}>{title}</Text>
      <Text style={appEmptyStateStyles.description}>{description}</Text>

      {showAction && (
        <View style={appEmptyStateStyles.actionWrap}>
          <AppButton title={actionTitle} fullWidth onPress={onPressAction} />
        </View>
      )}
    </View>
  )
}
