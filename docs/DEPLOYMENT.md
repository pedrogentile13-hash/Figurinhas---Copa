# 🚀 Guia de Deployment

Instruções para publicar o Figurinhas Copa 2026 nas lojas de apps.

## Pré-requisitos

1. **Conta Expo**: [expo.dev](https://expo.dev)
2. **EAS CLI**: `npm install -g eas-cli`
3. **Apple Developer Account** (para iOS)
4. **Google Play Developer Account** (para Android)
5. **Firebase Project** configurado

## Build com EAS

### 1. Login no EAS

```bash
eas login
```

### 2. Configurar EAS no Projeto

```bash
eas init
```

Isso cria o arquivo `eas.json`.

## Android

### Configuração Inicial

1. Configure `app.json`:

```json
{
  "expo": {
    "android": {
      "package": "com.figurinhas.copa2026",
      "versionCode": 1
    }
  }
}
```

2. Crie keystore (uma única vez):

```bash
eas credentials
```

Siga as instruções e salve suas credenciais de forma segura.

### Build

```bash
# Build de produção
eas build --platform android --type app-signing

# Build de pré-visualização
eas build --platform android --type preview

# Build local
eas build --platform android --local
```

### Upload para Google Play

```bash
# Crie um service account no Google Cloud Console
# Depois execute:
eas submit --platform android
```

Ou faça upload manual:
1. Acesse [Google Play Console](https://play.google.com/console)
2. Selecione seu app
3. Vá para **Release** > **Production**
4. Faça upload do `.aab` gerado

## iOS

### Pré-requisitos

1. Conta Apple Developer (R$ 99/ano)
2. Certificados e provisioning profiles configurados

### Configuração Inicial

1. Configure `app.json`:

```json
{
  "expo": {
    "ios": {
      "bundleIdentifier": "com.figurinhas.copa2026"
    }
  }
}
```

### Build

```bash
# Build de produção
eas build --platform ios --type app-store

# Build de simulação
eas build --platform ios --type simulator

# Build local
eas build --platform ios --local
```

### Upload para App Store

```bash
eas submit --platform ios
```

Ou faça upload manual:
1. Abra com Xcode: `open build/iosSimulator/Figurinhas Copa 2026.app`
2. Use Transporter para enviar

## Configuração de Versão

Antes de cada release, atualize:

```json
{
  "expo": {
    "version": "1.0.1",
    "android": {
      "versionCode": 2
    }
  }
}
```

## OTA Updates com Expo

Para atualizar o app sem passar pela app store:

### 1. Publicar Update

```bash
eas update
```

### 2. Testar Update

- Abra app no device
- Feche e reabra
- A atualização será instalada automaticamente

## GitHub Actions para CI/CD

Crie `.github/workflows/build.yml`:

```yaml
name: Build & Release

on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - uses: expo/expo-github-action@v8
        with:
          expo-version: latest
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}

      - run: npm install

      - run: eas build --platform android --wait
        env:
          EXPO_PUBLIC_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
          # ... outras variáveis
```

## Checklist Pré-Release

- [ ] Versão atualizada em `app.json`
- [ ] versionCode/versionNumber incrementados
- [ ] Variáveis de ambiente configuradas
- [ ] Testes manuais em device real
- [ ] Screenshots atualizadas para loja
- [ ] Release notes preparadas
- [ ] Firebase backup realizado
- [ ] Certificados SSL válidos

## Performance Tips

1. **Otimize imagens**: Use WebP ou comprimidas
2. **Lazy load screens**: Carregue telas sob demanda
3. **Code splitting**: Separe bundles
4. **Minify JS**: Já feito por Expo

## Monitoramento

Após lançamento:

1. Monitore Firebase Analytics
2. Acompanhe crash reports no Sentry (opcional)
3. Verifique reviews nas lojas
4. Monitor de performance com React Native Debugger

## Troubleshooting

### Build falha com "Provisioning Profile"
- Certifique-se de ter os certificados válidos
- Execute `eas credentials` novamente

### Upload no iOS demora
- Normal, pode levar 30min-1h
- Monitore em App Store Connect

### Android rejeitado com "politique"
- Verifique content rating
- Confirme compliance com Google Play policies

### App crashes ao abrir
- Verifique logs com `adb logcat`
- Teste em debug mode: `eas build --type preview`

## Recursos Úteis

- [EAS Docs](https://docs.expo.dev/eas/)
- [Firebase Docs](https://firebase.google.com/docs)
- [Google Play Console Help](https://support.google.com/googleplay)
- [App Store Connect Help](https://help.apple.com/app-store-connect/)

---

**Última atualização**: 2026-04-30
