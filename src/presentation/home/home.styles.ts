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
  content: {
    flex: 1,
  },
  body: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  filterBar: {
    paddingHorizontal: 24,
    paddingTop: 12,
    minHeight: 12,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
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
