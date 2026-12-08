export type AppConfirmDialogProps = {
  visible: boolean
  title: string
  message: string
  confirmLabel: string
  cancelLabel?: string
  confirmDestructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}
