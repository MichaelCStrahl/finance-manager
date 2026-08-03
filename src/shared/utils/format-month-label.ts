import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export const formatMonthLabel = (date = new Date()): string => {
  const label = format(date, 'MMMM yyyy', { locale: ptBR })
  return label.charAt(0).toUpperCase() + label.slice(1)
}
