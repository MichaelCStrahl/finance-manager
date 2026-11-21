# Finance Manager

App mobile de finanças pessoais (Expo SDK 58 · React Native · Expo Router · SQLite).

## Pré-requisitos

- **Node.js** compatível com Expo SDK 58:
  - **Recomendado:** LTS **22.13+** (linha 22)
  - Também suportado: **24.3+** ou **26+**
  - **Não suportado:** versões ímpares (23, 25, …)
- **npm**
- Conta no [Expo](https://expo.dev) (para build EAS)
- Para desenvolvimento local:
  - **Android:** Android Studio + emulador, ou dispositivo com USB debugging
  - **iOS (macOS):** Xcode + Device Hub / simulador

## Setup local

```bash
git clone <url-do-repositorio>
cd finance-manager
npm install
```

### Subir o Metro

```bash
npm start
```

Com o bundler rodando:

| Ação | Comando / atalho |
|------|------------------|
| Android | `npm run android` ou tecla `a` |
| iOS | `npm run ios` ou tecla `i` |
| Limpar cache | `npx expo start -c` |

### Observações (SDK 58)

- O **Expo Go da loja** pode não cobrir o SDK 58. Para dispositivo real, use um **APK de preview** (veja [Build](#build)).
- Em **Xcode 27**, o app de simulador é o **Device Hub** (não o antigo Simulator.app). O Expo CLI 58 já trata isso.
- Preferir **Node 22 LTS (≥ 22.13)** no dia a dia. Node 26 é aceito pelo SDK 58, mas a LTS costuma ser mais estável com tooling local.

### Scripts úteis

```bash
npm test              # testes unitários
npm run test:watch    # testes em watch
npm run db:generate   # gera migrations Drizzle
npm run db:studio     # Drizzle Studio
```

## Build

O projeto usa **EAS Build**. Profiles em [`eas.json`](./eas.json):

| Profile | Uso |
|---------|-----|
| `preview` | APK interno para testar em dispositivo real |
| `development` | Dev client (requer `expo-dev-client`) |
| `production` | Build de produção (Play Store / release) |

### 1. Login e CLI

```bash
npm install -g eas-cli
eas login
```

Confirme que o projeto está vinculado (já existe `extra.eas.projectId` em `app.json`).

### 2. APK para testar no celular (recomendado)

O profile `preview` já está configurado com `android.buildType: "apk"`.

```bash
eas build -p android --profile preview
```

1. Aguarde o build na nuvem.
2. Baixe o APK pelo link da CLI ou em [expo.dev](https://expo.dev) → projeto → Builds.
3. Instale no aparelho (permitir instalação de fontes desconhecidas).
4. Package: `com.michaelstrahl.financemanager`.

### 3. Outros builds

```bash
# Produção (Android — em geral AAB)
eas build -p android --profile production

# iOS (requer Apple Developer)
eas build -p ios --profile preview
eas build -p ios --profile production
```

Gera pastas nativas locais (`android` / `ios`). Para o fluxo padrão do time, prefira **EAS**.

## Stack (resumo)

- Expo 58 · React Native · Expo Router
- SQLite (`expo-sqlite`) + Drizzle
- Arquitetura MVVM — detalhes em [`AGENTS.md`](./AGENTS.md) e [`MVP.md`](./MVP.md)
