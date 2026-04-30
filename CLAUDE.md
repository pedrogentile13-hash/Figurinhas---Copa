# Figurinhas Copa 2026 - Documentação do Projeto

## Visão Geral

Aplicativo mobile de coleção de figurinhas da Copa do Mundo 2026, desenvolvido com React Native + Expo. Foco em UX minimalista, sistema de trocas com QR Code e sincronização com Firebase.

## Tecnologias Principais

- **Framework**: React Native 0.76 com Expo 52
- **Linguagem**: TypeScript
- **State Management**: Zustand
- **Persistência Local**: AsyncStorage
- **Backend**: Firebase (Auth + Firestore)
- **Navegação**: React Navigation v6
- **UI**: React Native built-ins + Custom components

## Arquitetura

### Camadas

1. **Screens** - Telas da aplicação (UI)
2. **Components** - Componentes reutilizáveis
3. **Hooks** - Custom hooks com Zustand stores
4. **Services** - Lógica de negócio e integração
5. **Types** - Definições TypeScript
6. **Data** - Dados mockados (stickers)

### Fluxo de Estado

```
App Component
  ├── useAuth Hook (Zustand Store)
  │   └── user state
  ├── useCollection Hook (Zustand Store)
  │   └── collection + statistics
  ├── useTheme Hook (Zustand Store)
  │   └── theme preference
  └── Navigation
      ├── LoginScreen (quando não autenticado)
      └── MainTabNavigator
          ├── AlbumScreen
          ├── StatsScreen
          ├── TradeScreen
          └── SettingsScreen
```

## Funcionalidades Implementadas

### ✅ Completas

1. **Álbum Digital** - Grid de 980 figurinhas com 3 categorias
2. **Estados de Figurinha** - Não tenho, tenho, repetida, brilhante
3. **Estatísticas** - Progresso, por categoria, insights
4. **Tema** - Claro/escuro com persistência
5. **Autenticação Local** - Login anônimo e estrutura para Google
6. **Persistência** - AsyncStorage para dados locais
7. **UI/UX** - Componentes customizados, animações suaves

### 🟡 Parcialmente Implementadas

1. **Sistema de Trocas** - UI pronta, logic pendente de Firebase
2. **QR Code** - Estrutura pronta, geração visual mock
3. **Scanner** - Integração de câmera pronta, scanner mock

### ⬜ Pendentes (Firebase)

1. **Sincronização em Nuvem** - Estrutura pronta, services vazios
2. **Amigos** - UI estruturada, backend pendente
3. **Trocas em Tempo Real** - Listeners do Firestore

## Estrutura de Dados

### UserCollection

```typescript
{
  userId: string,
  stickers: {
    [id: number]: {
      stickerId: number,
      have: 1 | 0,
      duplicates: number,
      hasBrilliant: boolean,
      markedAt: timestamp
    }
  },
  totalHave: number,
  totalDuplicates: number,
  totalBrilliant: number,
  updatedAt: timestamp
}
```

### Sticker

```typescript
{
  id: number,
  number: number (1-980),
  name: string,
  category: 'especiais' | 'bola-paises' | 'historia',
  rarity: 'normal' | 'rara' | 'brilhante',
  imageUrl: string
}
```

## Guia de Desenvolvimento

### Adicionar Nova Funcionalidade

1. **Criar tipo** em `src/types/index.ts`
2. **Criar hook** em `src/hooks/` com Zustand
3. **Criar serviço** em `src/services/` se necessário
4. **Criar componente** em `src/components/` se reutilizável
5. **Implementar tela** em `src/screens/`

### Integrar Firebase

1. Adicionar credenciais em `.env.local`
2. Implementar em `src/services/firebase.ts`
3. Atualizar hooks em `src/hooks/` com chamadas Firebase
4. Adicionar listeners em `useEffect` das telas

### Adicionar Novo Scanner

```typescript
// Em TradeScreen.tsx
import { BarCodeScanner } from 'expo-barcode-scanner';

const handleQRCodeScanned = ({ data }) => {
  const friendData = JSON.parse(data);
  // Processar dados do amigo
};
```

## Padrões de Código

### Componentes

```typescript
interface Props {
  prop1: string;
  prop2: number;
}

export function ComponentName({ prop1, prop2 }: Props) {
  const theme = useTheme();
  
  return (
    <View style={[styles.container, { color: theme.colors.primary }]}>
      {/* JSX */}
    </View>
  );
}

const styles = StyleSheet.create({
  // estilos
});
```

### Hooks

```typescript
interface Store {
  state: Type;
  action: () => Promise<void>;
}

export const useHookStore = create<Store>((set, get) => ({
  // implementação
}));

export function useHook() {
  return useHookStore();
}
```

## Performance

### Otimizações Implementadas

- [x] Zustand para state management (sem re-renders desnecessários)
- [x] FlatList para grid de figurinhas com virtualization
- [x] AsyncStorage para evitar parse JSON em cada render
- [x] Temas salvos localmente
- [x] Animações com React Native Animated API

### Próximas Otimizações

- [ ] Image caching com react-native-fast-image
- [ ] Code splitting com lazy loading
- [ ] Memoization de componentes com memo()
- [ ] Batching de Firebase updates

## Testes

### Dados de Teste

- 980 figurinhas mockadas em `src/data/stickers.ts`
- Distribuição realista de raridades
- Coleções simuladas para teste de trocas

### Cenários de Teste

1. **Onboarding**: Login anônimo → Initialize collection
2. **Álbum**: Grid render → Detail modal → Add sticker
3. **Estatísticas**: Progress calculation → Category breakdown
4. **Trocas**: Compare collections → Show trade options

## Deployment

### Android

```bash
npm install -g eas-cli
eas build --platform android
eas submit --platform android
```

### iOS

```bash
eas build --platform ios
eas submit --platform ios
```

## Variáveis de Ambiente

```
EXPO_PUBLIC_FIREBASE_API_KEY
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN
EXPO_PUBLIC_FIREBASE_PROJECT_ID
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
EXPO_PUBLIC_FIREBASE_APP_ID
EXPO_PUBLIC_GOOGLE_CLIENT_ID
```

## Troubleshooting

### App não carrega
- `npm cache clean --force`
- `rm -rf node_modules && npm install`

### Erro de tipo
- `npm run type-check`

### Cache de Expo
- `expo prebuild --clean`

## Próximas Features

1. **Realtime Updates** - WebSocket para trocas ao vivo
2. **Badges** - Sistema de achievement
3. **Rankings** - Leaderboard de usuários
4. **Social** - Compartilhar progresso em redes
5. **Missões** - Desafios diários/semanais

## Contato & Suporte

Para dúvidas sobre a arquitetura ou desenvolvimento, consulte este documento.

---

**Última atualização**: 2026-04-30
**Versão**: 1.0.0
