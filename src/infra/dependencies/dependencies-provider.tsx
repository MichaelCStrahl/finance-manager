import { createContext, useContext, type ReactNode } from 'react'

import type { AppDependencies } from '@/src/infra/dependencies/create-dependencies'

const DependenciesContext = createContext<AppDependencies | null>(null)

type DependenciesProviderProps = {
  value: AppDependencies
  children: ReactNode
}

export function DependenciesProvider({
  value,
  children,
}: DependenciesProviderProps) {
  return (
    <DependenciesContext.Provider value={value}>
      {children}
    </DependenciesContext.Provider>
  )
}

export function useDependencies(): AppDependencies {
  const dependencies = useContext(DependenciesContext)

  if (!dependencies) {
    throw new Error(
      'useDependencies must be used within DependenciesProvider.',
    )
  }

  return dependencies
}
