import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const homeStyles = StyleSheet.create({
  /**
   * Fundo do SafeArea superior = header, para a status bar (Android)
   * ficar na mesma cor do bloco de resumo.
   */
  screen: {
    flex: 1,
    backgroundColor: colors.header,
  },
  body: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.header,
    padding: 24,
  },
  errorText: {
    color: colors.text.primary,
    fontSize: 16,
    textAlign: 'center',
  },
  errorDetail: {
    marginTop: 8,
    color: colors.text.muted,
    fontSize: 14,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    gap: 12,
  },
  emptyText: {
    color: colors.text.muted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 32,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    paddingTop: 8,
    backgroundColor: colors.bg,
  },
})
