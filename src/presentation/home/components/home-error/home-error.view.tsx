import { FC } from 'react'

import { AppScreenError } from '@/src/shared/components/app-screen-error/app-screen-error'

type HomeErrorViewProps = {
  message: string
}

export const HomeErrorView: FC<HomeErrorViewProps> = ({ message }) => {
  return (
    <AppScreenError
      title="Não foi possível carregar o mês."
      message={message}
    />
  )
}
