import { Text, View } from 'react-native'

import { formatCents } from '@/src/shared/utils/format-cents'
import type { HomeEntry } from '@/src/presentation/home/home.types'

type HomeEntryItemViewProps = {
  entry: HomeEntry
}

export const HomeEntryItemView = ({ entry }: HomeEntryItemViewProps) => {
  return (
    <View
      style={{
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e5e5',
      }}
    >
      <Text>
        {entry.kind === 'income' ? 'Entrada' : 'Saída'} · {entry.name}
      </Text>
      <Text>
        {formatCents(entry.amountCents)} · {entry.occurredOn}
      </Text>
    </View>
  )
}
