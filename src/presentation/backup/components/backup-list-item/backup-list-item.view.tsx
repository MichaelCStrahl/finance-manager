import { FC } from 'react'
import { Text, View } from 'react-native'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import type { BackupListItem } from '@/src/presentation/backup/backup.types'
import { backupListItemStyles } from '@/src/presentation/backup/components/backup-list-item/backup-list-item.styles'

type BackupListItemViewProps = {
  item: BackupListItem
  disabled: boolean
  onShare: (backupId: string) => void
  onRestore: (backupId: string) => void
  onDelete: (backupId: string) => void
}

export const BackupListItemView: FC<BackupListItemViewProps> = ({
  item,
  disabled,
  onShare,
  onRestore,
  onDelete,
}) => {
  return (
    <View style={backupListItemStyles.card}>
      <View style={backupListItemStyles.header}>
        <Text style={backupListItemStyles.typeLabel}>{item.typeLabel}</Text>
        <Text style={backupListItemStyles.statusLabel}>{item.statusLabel}</Text>
      </View>

      <Text style={backupListItemStyles.meta}>
        {item.createdAtLabel} · {item.sizeLabel}
      </Text>

      <View style={backupListItemStyles.actions}>
        {item.canShare && (
          <View style={backupListItemStyles.actionButton}>
            <AppButton
              title="Compartilhar"
              variant="secondary"
              fullWidth
              disabled={disabled}
              onPress={() => onShare(item.id)}
            />
          </View>
        )}

        {item.canRestore && (
          <View style={backupListItemStyles.actionButton}>
            <AppButton
              title="Restaurar"
              variant="secondary"
              fullWidth
              disabled={disabled}
              onPress={() => onRestore(item.id)}
            />
          </View>
        )}

        <View style={backupListItemStyles.actionButton}>
          <AppButton
            title="Excluir"
            variant="danger"
            fullWidth
            disabled={disabled}
            onPress={() => onDelete(item.id)}
          />
        </View>
      </View>
    </View>
  )
}
