import { StyleSheet } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

export const appDrawerStyles = StyleSheet.create({
  backdropRoot: {
    flex: 1,
  },
  backdropDim: {
    backgroundColor: colors.overlay,
  },
  panelContainer: {
    ...StyleSheet.absoluteFill,
    flexDirection: 'row',
  },
  panel: {
    width: 300,
    maxWidth: '82%',
    height: '100%',
    backgroundColor: colors.header,
    paddingHorizontal: 20,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: colors.border,
  },
  title: {
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  itemPressed: {
    opacity: 0.75,
  },
  itemActive: {
    backgroundColor: colors.shape,
  },
  itemLabel: {
    color: colors.text.secondary,
    fontSize: 16,
    fontWeight: '600',
  },
  itemLabelActive: {
    color: colors.text.primary,
  },
})
