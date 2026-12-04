# AGENTS.md — Finance Manager

Instruções obrigatórias para agentes de código neste repositório.
Em conflito de **padrão de código**, este arquivo prevalece.

Stack: Expo 54 · React Native · Expo Router · SQLite (`expo-sqlite`) · Drizzle · Jest · TypeScript.

---

## 1. Princípios

1. **Entendimento do código em primeiro lugar.** A prioridade na escrita é que o código seja fácil de ler e seguir depois — não reduzir o número de linhas.
   - Prefira nomes explícitos, early return e ramos com `if`/`return` a ternários aninhados, flags opacas e compactação.
   - Ternário só quando a expressão for óbvia (ex.: default simples).
   - Se dois modos se misturam (ex.: seleção simples vs múltipla), trate cada modo em um ramo ou função própria.
2. **Uma responsabilidade por arquivo** — não misturar View, styles, mapper, types, schema e ViewModel no mesmo arquivo.
   - ViewModel: só estado, efeitos e handlers. Sem definir factories, mappers, schemas Zod ou helpers puros no mesmo arquivo.
   - Mapper da feature: defaults do formulário e conversão UI ↔ request de use case.
   - Helper genérico (2+ features): `src/shared/utils/<name>.ts` — **um helper por arquivo** + spec.
   - Helper local de uma feature: `presentation/<feature>/helpers/<name>.ts` + spec — **um helper por arquivo**.
   - Helper local de um componente shared: `helpers/<name>.ts` + spec na pasta do componente — **um helper por arquivo**, sem barrel.
   - Helper local de um hook shared: `src/shared/hooks/<hook>/helpers/<name>.ts` + spec — **um helper por arquivo**.
3. **Criar componente** quando houver UI reutilizável ou bloco visual distinto (loading, erro, item de lista, stat…).
4. **Não criar** `index.ts` **(barrels)** em `presentation/`, `shared/`, `application/`, `domain/` sem pedido explícito.
5. **Barrels permitidos apenas** em:
  - `src/infra/dependencies/index.ts`
  - `src/infra/database/index.ts`
  - `src/infra/database/drizzle/schema/index.ts`
  - `src/infra/database/drizzle/seeds/index.ts`
6. Imports sempre pelo **arquivo concreto** (exceto barrels listados acima).
7. Path aliases: `@/src/*` → `src/*`, `@/test/*` → `test/*`. Preferir alias a `../../../`.
8. Aspas **simples** no TypeScript/TSX.
9. **Identificadores, arquivos, erros de use case e** `describe` **de testes em inglês.**
10. **Copy de UI (labels, botões, mensagens de tela) em português (pt-BR).**
11. Valores monetários sempre em **centavos inteiros** (`amountCents`). Formatação BRL só na UI via `formatCents`.
12. Ícones: `lucide-react-native` (nunca emoji/Unicode como ícone de UI).
13. Cores: `@/src/shared/theme/colors` — sem hex solto nas features.
14. Não inventar arquitetura paralela (pastas `view-models/` na raiz, Controllers HTTP, etc.).
15. Não editar `tmp/` (projetos de referência).
16. Não criar commits / PRs / docs extras a menos que o usuário peça.
17. **Não instalar pacotes** (`npm install`, `npx expo install`, etc.). Apenas **indicar** qual pacote/versão o usuário deve instalar e, se útil, o comando sugerido — a instalação fica a cargo do usuário.

---



## 2. Arquitetura e direção de dependências

```
Route (src/app)
  → ViewModel (presentation)  →  Use Cases (application)
  → View (props only)              → Repository contracts (application)
                                         → Drizzle repos (infra)
```

**Model (MVVM)** = `src/application` + `src/domain` + `src/infra` — **nunca** uma pasta `models/` dentro de `presentation`.


| De → Para                                                                                           | Permitido? |
| --------------------------------------------------------------------------------------------------- | ---------- |
| `app` → `presentation`, `infra/dependencies`, `infra/database` (boot no layout)                     | Sim        |
| `presentation` ViewModel → `useDependencies().useCases`, `shared`, types/mapper da feature          | Sim        |
| `presentation` View → `shared`, `components/` da feature; ViewModel **só como tipo** (`XViewModel`) | Sim        |
| `presentation` → Drizzle, schema, repos concretos, `createDb`                                       | **Não**    |
| `application` → contratos de repo + `@types` + `domain`                                             | Sim        |
| `application` → `infra` / `presentation`                                                            | **Não**    |
| `domain` → libs puras apenas                                                                        | Sim        |
| `infra` → implementa contratos `application`                                                        | Sim        |
| `test/repositories` → contratos `application`                                                       | Sim        |


---



## 3. Estrutura de pastas

```
src/
  app/                         # rotas Expo Router (finas)
  presentation/<feature>/      # tela: VM + View + types/mapper/styles + components/
  application/
    repositories/              # interfaces
    use-cases/                 # classes + *.spec.ts
  domain/                      # regras puras
  infra/
    dependencies/              # composition root + React provider
    database/drizzle/          # client, schema, migrations, seeds, repos, mappers, bootstrap
  shared/
    components/                # AppButton, AppInput, KeyboardContainer…
    theme/                     # colors.ts (DT Money)
    utils/                     # um helper por arquivo + *.spec.ts
    hooks/                     # hooks usados em 2+ features (sem UI)
    validation/                # schemas Zod de campo usados em 2+ features
  @types/                      # tipos de domínio ambient (sem export)
test/
  repositories/                # InMemory* para testes de use case
```



### Onde colocar código novo


| Situação                                | Destino                                      |
| --------------------------------------- | -------------------------------------------- |
| Usado em **uma** feature                | `presentation/<feature>/` ou `…/components/` |
| Factory / mapper UI ↔ use case          | `presentation/<feature>/<feature>.mapper.ts` |
| Helper puro usado em **2+** features    | `src/shared/utils/` (1 helper + spec)        |
| Hook usado em **2+** features (sem UI)  | `src/shared/hooks/` (1 hook + helpers/spec)  |
| Schema Zod de campo usado em **2+** features | `src/shared/validation/` (1 schema + spec) |
| Usado em **2+** features (UI/util/tema) | `src/shared/`                                |
| Regra de negócio / caso de uso          | `src/application/use-cases/`                 |
| Contrato de persistência                | `src/application/repositories/`              |
| Implementação SQLite                    | `src/infra/database/drizzle/`                |
| Regra pura sem I/O                      | `src/domain/`                                |
| Double de teste                         | `test/repositories/`                         |


---



## 4. Expo Router (`src/app`)

- Rota **fina**: instancia o ViewModel, passa props para a View, configura `Stack.Screen` se necessário.
- **Não** colocar UI de negócio, load de dados ou use cases na rota.
- Boot do banco **apenas** em `src/app/_layout.tsx`: `bootstrapDatabase()` → `createDependencies(db)` → `DependenciesProvider`.

```tsx
// ✅
export default function HomeRoute() {
  const props = useHomeViewModel()
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <HomeView {...props} />
    </>
  )
}

// ❌ View chamando o hook; rota com FlatList / useCases
```

---



## 5. Presentation (MVVM)



### 5.1 Feature

```
src/presentation/<feature>/
  use-<feature>.viewModel.ts
  <feature>.view.tsx
  <feature>.styles.ts          # se a tela tiver estilos próprios
  <feature>.types.ts           # tipos só da tela
  <feature>.mapper.ts          # defaults do form + UI ↔ request de use case
  components/                  # subviews só desta feature
    <name>/                    # pasta por componente (como em shared/components)
      <name>.view.tsx
      <name>.styles.ts         # se o componente tiver estilos próprios
  <variant>/                   # se a tela tiver modos distintos (ex.: income/, expense/)
    use-<variant>.viewModel.ts # schema + mapper + View próprios
```



### 5.2 Naming


| Papel           | Arquivo                          | Export                             |
| --------------- | -------------------------------- | ---------------------------------- |
| ViewModel       | `use-home.viewModel.ts`          | `useHomeViewModel`, `HomeViewModel` |
| View            | `home.view.tsx`                  | `HomeView`                         |
| Styles          | `home.styles.ts`                 | `homeStyles` / `homeSummaryStyles` |
| Types           | `home.types.ts`                  | `HomeEntry`, `HomeSummary`, …      |
| Mapper UI       | `home.mapper.ts`                 | `toHomeEntries`, …                 |
| Subview         | `home-summary/home-summary.view.tsx` | `HomeSummaryView`              |
| Hook (feature)  | `use-expense-lookups.ts`         | `useExpenseLookups`                |


- Pastas e **nomes de arquivo** multi-palavra: sempre **kebab-case** (`use-home.viewModel.ts`, `use-fixed-installment-fields.ts`).
- **Exports** (funções/tipos) continuam em camelCase / PascalCase (`useHomeViewModel`, `HomeView`).
- Sufixos obrigatórios quando aplicável: `.view.tsx`, `.viewModel.ts`, `.styles.ts`, `.types.ts`, `.mapper.ts`.
- ❌ Evitar camelCase no nome do arquivo (`useHome.viewModel.ts`, `useTransactionPersistActions.ts`).



### 5.3 View

```tsx
export const HomeView: FC<HomeViewModel> = (props) => { … }
```

- Não chama `useXViewModel()` da **feature** (a rota faz esse wiring).
- Importa do ViewModel **somente** o tipo `XViewModel` (nunca `ReturnType<typeof useXViewModel>`).
- O arquivo do ViewModel exporta `useXViewModel` e o tipo `XViewModel` (props da View).
- Não importa Drizzle, repos, use cases, `createDependencies`.
- Sem `useState` próprio. Estado de interação local de um componente shared fica no ViewModel **desse** componente.
- Usa `shared` (theme, utils, AppButton…) e `components/` locais.



### 5.4 ViewModel

```ts
export type HomeViewModel = { … }

export const useHomeViewModel = (): HomeViewModel => {
  const { useCases } = useDependencies()
  // estado + efeitos + handlers
  return { … }
}
```

- Usa **apenas** `useDependencies().useCases` (não `repositories` / `db`).
- Sem JSX.
- Sem definir factories de default, mappers, schemas Zod ou helpers puros — importar do mapper/schema da feature ou de `shared/utils`.
- Sem imports de `drizzle-orm`, schema Drizzle ou `Drizzle*Repository`.



### 5.5 Shared vs components da feature

- `presentation/<feature>/components/` → específico da tela.
- `shared/components/` → genérico (botão, input, keyboard…).

---



## 6. Shared



### Components

```
src/shared/components/<kebab-name>/
  <kebab-name>.tsx                      # API pública: composition root (VM → View), se houver VM
  <kebab-name>.view.tsx                 # View (props only) — se houver ViewModel
  use-<kebab-name>.viewModel.ts         # estado de interação local — se necessário
  <kebab-name>.types.ts                 # se o contrato for grande
  helpers/<name>.ts                     # lógica pura local — um helper por arquivo (+ spec)
  <kebab-name>.styles.ts
```

- Named export (`export const AppButton`).
- Styles no arquivo `.styles.ts` irmão — não `StyleSheet` grande inline no componente.
- A **View** do componente não chama o ViewModel; o arquivo público (`app-input.tsx`) faz o wiring — é o composition root do widget (análogo à rota na feature).
- ViewModel de componente shared: só interação local (focus, contagem, teclado, open do select, insets). Sem use cases nem regra de negócio da feature.
- Lógica pura do widget (normalizar valor, toggle, label): `helpers/` — o ViewModel chama, a View não.
- Sem ViewModel quando o componente é puramente visual (`AppButton`).
- Estado que a **tela coordena** (sheet visível, submit, valores do formulário) permanece no ViewModel da feature.
- **Sem** `shared/components/index.ts`.

### Hooks

```
src/shared/hooks/<kebab-name>/   # ex.: use-fixed-installment-fields
  <kebab-name>.ts                # hook (mesmo nome da pasta; estado + handlers, sem JSX)
  <kebab-name>.types.ts          # se o contrato for grande
  helpers/<name>.ts              # lógica pura local — um helper por arquivo (+ spec)
```

- Usado quando **2+** features compartilham a mesma ligação de formulário/estado, sem ser um widget visual.
- **Sem** `shared/hooks/index.ts`.

### Theme

- Fonte única: `src/shared/theme/colors.ts`.
- Tokens principais: `bg`, `header`, `income`, `expense`, `total`, `shape`, `text.*`, `border`, `danger`, `focus` (DT Money).



### Utils

- **Um helper por arquivo** + spec colocalizado (`format-cents.ts` / `format-cents.spec.ts`).
- Exemplos: `formatCents`, `formatDisplayDate`, `currentYearMonth`, `formatMonthLabel`.

### Validation

- Schema Zod de campo compartilhado: `src/shared/validation/<name>.ts` + spec — **um schema por arquivo**.
- Schema do formulário da variante (receita vs despesa) permanece na pasta da variante.

### Ícones

```tsx
import { ArrowUp, ArrowDown } from 'lucide-react-native'
// ❌ '↑' / '↓' como ícone de UI
```

Requer `react-native-svg` (já no projeto).

---



## 7. Application



### Use cases

- Arquivo: `kebab-case.ts` — `create-expense.ts`, `list-incomes-by-month.ts`.
- Classe: `CreateExpenseUseCase` com método `async execute(...)`.
- `CreateXUseCaseRequest` / `CreateXUseCaseResponse` no mesmo arquivo.
- Construtor recebe **interfaces** de repositório.
- Mensagens de erro em inglês, com ponto final quando já for o padrão: `'Category not found.'`.



### Contratos

- `src/application/repositories/<entity>-repository.ts`
- `export interface ExpensesRepository { … }`
- Sem detalhe de SQL/Drizzle.



### Composition root keys

Em `create-dependencies.ts`, chaves camelCase alinhadas ao caso: `createExpense`, `listIncomesByMonth`, `getMonthSummary`.

---



## 8. Domain e `@types`

- `src/domain/` — funções puras (ex.: `isActiveInMonth`); testáveis sem DB.
- `src/@types/*.d.ts` — tipos **ambientes** (`type Expense = { … }`) **sem** `export`.
- Incluir `Create*Data` / `Update*Data` junto da entidade.
- `RecurrenceType`: `'once' | 'fixed' | 'indefinite'`.
- Não duplicar o modelo de domínio dentro de use cases ou Views.

---



## 9. Infra (Drizzle + DI)



### Boot (§10 MVP)

1. `createDb()` / `openDatabaseSync`
2. `migrate`
3. `runSeeds` (idempotente — só se tabela vazia)
4. `createDependencies(db)`
5. `DependenciesProvider` → então renderizar rotas



### Repositórios

- `drizzle-<entities>-repository.ts`
- `export class DrizzleXRepository implements XRepository`
- UUID via `expo-crypto` (`randomUUID`)
- Timestamps ISO string; `createdAt` imutável no update
- Nullable explícito: preferir `!== undefined` a `??` quando `null` for valor válido



### Mappers Drizzle

- `src/infra/database/drizzle/mappers/<entity>-mapper.ts`
- `EntityMapper.toDomain(row)` (e variantes)
- Usados **só** pelos repos Drizzle — não pela presentation
- Não é obrigatório `toDrizzle` se o insert/update monta o payload no repo sem repetição



### Seeds

- Arquivos por tabela; `SYSTEM_*_SEEDS`; `isSystem: true`
- Não reseedar se a tabela já tiver dados



### DI

```ts
const { useCases } = useDependencies()
await useCases.getMonthSummary.execute({ yearMonth })
```

ViewModels **não** usam `dependencies.db` nem `dependencies.repositories` no fluxo normal.

---



## 10. Testes

- Spec **colocalizado**: `create-expense.spec.ts` ao lado de `create-expense.ts`.
- Use cases: injetar `InMemory*Repository` de `@/test/repositories/…`.
- Não usar SQLite/Drizzle em unitário de use case.
- Padrão: `let sut`, `describe('Create Expense Use Case', …)`, `beforeEach`.
- Utils/domain: sempre com spec quando houver lógica.
- Scripts: `npm test`, `npm run test:watch`.

---



## 11. UI / UX (DT Money)

- Inspiração visual: [DT Money (Figma)](https://www.figma.com/community/file/1138814493269096792/dt-money).
- Preferir `AppButton`, `AppInput`, `KeyboardContainer` a primitivos crus em formulários.
- Status bar / safe area superior alinhada à cor do header da tela (`colors.header`) quando o header for escuro.
- Formulários em tela cheia: `KeyboardContainer`. Overlays (Modal / Bottom Sheet): `KeyboardOverlay` envolvendo a raiz da overlay.

---



## 12. Estilo de export


| Camada                                          | Preferência                                                         |
| ----------------------------------------------- | ------------------------------------------------------------------- |
| Views / shared components                       | `export const X: FC<…> = …`                                         |
| ViewModels                                      | `export type XViewModel` + `export const useXViewModel = (): XViewModel => …` |
| Use cases / repos / mappers Drizzle / in-memory | `export class …`                                                    |
| Utils / domain / bootstrap                      | `export function` **ou** `export const` — **um estilo por arquivo** |
| Styles                                          | `export const xStyles = StyleSheet.create(…)`                       |
| Rotas                                           | `export default function XRoute`                                    |
| Restante                                        | **named exports** (evitar `default` fora de rotas)                  |


---



## 13. Checklist antes de entregar código

- [ ] Código está fácil de entender (ramos claros; sem ternário aninhado)
- [ ] Arquivo tem uma responsabilidade clara; nome em kebab-case e sufixo de naming correto
- [ ] ViewModel sem factory/mapper/helper puro (estão no mapper da feature ou em `shared/utils`)
- [ ] ViewModel da feature sem estado de widget (focus/contagem ficam no VM do componente shared)
- [ ] Nada de barrel novo em presentation/shared/application
- [ ] View da feature não chama o ViewModel da feature; rota faz o wiring
- [ ] ViewModel só fala com `useCases` via `useDependencies`
- [ ] Use case só depende de interfaces de repositório
- [ ] Cores/ícones/formatadores via `shared`
- [ ] UI em pt-BR; código/erros de domínio em inglês
- [ ] Specs atualizados/criados quando houver lógica nova
- [ ] Alinhado a `MVP.md` (regras de negócio / aceite)
- [ ] Nenhuma instalação de pacote feita pelo agente — só indicação ao usuário, se necessário

---



## 14. Referências

- Produto, modelo de dados, UX, validações: `[MVP.md](./MVP.md)`
- Exemplo de tela: `src/presentation/home/`
- Composition root: `src/infra/dependencies/`

