import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appBottomSheetStyles = StyleSheet.create({
  backdropRoot: {
    flex: 1,
  },
  sheetContainer: {
    justifyContent: 'flex-end',
  },
  backdropDim: {
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
  },
  sheet: {
    width: '100%',
    backgroundColor: colors.shape,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '92%',
  },
  dragArea: {
    paddingBottom: 4,
  },
  handleArea: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 6,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 999,
    backgroundColor: colors.border,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  title: {
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: '700',
  },
  body: {
    flexShrink: 1,
    paddingHorizontal: 20,
  },
})
