import { FC } from 'react'
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { DatabaseBackup } from 'lucide-react-native'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import { AppConfirmDialog } from '@/src/shared/components/app-confirm-dialog/app-confirm-dialog'
import { AppEmptyState } from '@/src/shared/components/app-empty-state/app-empty-state'
import { AppNavigationMenu } from '@/src/shared/components/app-navigation-menu/app-navigation-menu'
import { AppScreenLoading } from '@/src/shared/components/app-screen-loading/app-screen-loading'
import { colors } from '@/src/shared/theme/colors'
import { backupStyles } from '@/src/presentation/backup/backup.styles'
import { BackupListItemView } from '@/src/presentation/backup/components/backup-list-item/backup-list-item.view'
import type { BackupViewModel } from '@/src/presentation/backup/use-backup.viewModel'

export const BackupView: FC<BackupViewModel> = ({
  items,
  isLoading,
  isExportingCsv,
  isExportingSqlite,
  isImporting,
  isRestoring,
  errorMessage,
  dialog,
  onExportCsv,
  onExportSqlite,
  onShareBackup,
  onRestoreBackup,
  onDeleteBackup,
  onImportFromDevice,
  onDismissError,
  onDismissDialog,
}) => {
  if (isLoading && items.length === 0) {
    return <AppScreenLoading />
  }

  const isBusy =
    isExportingCsv || isExportingSqlite || isImporting || isRestoring

  return (
    <SafeAreaView style={backupStyles.screen} edges={['top', 'left', 'right']}>
      <View style={backupStyles.header}>
        <AppNavigationMenu />
        <Text style={backupStyles.title}>Backup</Text>
      </View>

      <View style={backupStyles.body}>
        <Text style={backupStyles.description}>
          Os dados ficam só neste aparelho. Faça backup e guarde fora do app.
          Depois de criar, use Compartilhar no item da lista. O CSV é só para
          planilha; para recuperar dados use o backup SQLite.
        </Text>

        {errorMessage != null && (
          <Pressable
            style={backupStyles.errorBanner}
            onPress={onDismissError}
            accessibilityRole="button"
          >
            <Text style={backupStyles.errorText}>{errorMessage}</Text>
          </Pressable>
        )}

        <Text style={backupStyles.sectionTitle}>Criar backup</Text>
        <View style={backupStyles.actions}>
          <AppButton
            title="Exportar CSV"
            variant="secondary"
            fullWidth
            isLoading={isExportingCsv}
            disabled={isBusy && !isExportingCsv}
            onPress={onExportCsv}
          />
          <AppButton
            title="Exportar banco (SQLite)"
            fullWidth
            isLoading={isExportingSqlite}
            disabled={isBusy && !isExportingSqlite}
            onPress={onExportSqlite}
          />
        </View>

        <Text style={backupStyles.sectionTitle}>Recuperar</Text>
        <View style={backupStyles.actions}>
          <AppButton
            title="Importar do dispositivo"
            variant="secondary"
            fullWidth
            isLoading={isImporting}
            disabled={isBusy && !isImporting}
            onPress={onImportFromDevice}
          />
        </View>

        <Text style={backupStyles.sectionTitle}>Backups neste aparelho</Text>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={backupStyles.listContent}
          renderItem={({ item }) => (
            <BackupListItemView
              item={item}
              disabled={isBusy}
              onShare={onShareBackup}
              onRestore={onRestoreBackup}
              onDelete={onDeleteBackup}
            />
          )}
          ListEmptyComponent={
            <AppEmptyState
              title="Nenhum backup ainda"
              description="Exporte o banco SQLite para recuperar depois. O CSV serve só como planilha."
              icon={<DatabaseBackup size={24} color={colors.text.muted} />}
            />
          }
        />
      </View>

      {(isRestoring || isImporting) && (
        <View style={backupStyles.busyOverlay}>
          <ActivityIndicator color={colors.text.inverse} />
          <Text style={backupStyles.busyText}>
            {isRestoring ? 'Restaurando backup…' : 'Importando backup…'}
          </Text>
        </View>
      )}

      <AppConfirmDialog
        visible={dialog != null}
        title={dialog?.title ?? ''}
        message={dialog?.message ?? ''}
        confirmLabel={dialog?.confirmLabel ?? 'OK'}
        cancelLabel={dialog?.cancelLabel}
        confirmDestructive={dialog?.confirmDestructive}
        onConfirm={() => dialog?.onConfirm()}
        onCancel={onDismissDialog}
      />
    </SafeAreaView>
  )
}
