# ⚽ Figurinhas Copa 2026

Um aplicativo mobile de coleção de figurinhas da Copa do Mundo 2026, desenvolvido com React Native, Expo e TypeScript. Inclui sistema de trocas por QR Code, estatísticas detalhadas e design moderno.

## 🎯 Funcionalidades

### 📚 Álbum de Figurinhas
- **980 figurinhas** organizadas em 3 categorias:
  - Especiais (5 figurinhas)
  - Bola e Países (260 figurinhas)
  - História (715 figurinhas)
- Grid visual com estados: não tenho, tenho, repetida, brilhante
- Modal detalhado para cada figurinha
- Gerenciamento de duplicatas

### 📊 Estatísticas
- Percentual de completação
- Total de figurinhas (tenho, faltam, repetidas, brilhantes)
- Progresso por categoria
- Gráficos de progresso
- Insights automáticos

### 🔄 Sistema de Trocas
- Geração de QR Code pessoal
- Scanner de QR Code para adicionar amigos
- Comparação automática de coleções
- Visualização de figurinhas para trocar
- Histórico de trocas (preparado para Firebase)

### 👤 Usuário
- Login anônimo ou com Google
- Dados salvos localmente
- Sincronização com Firebase (quando configurado)

### ⚙️ Configurações
- Tema claro/escuro
- Exportar dados
- Resetar coleção
- Informações da conta
- Gerenciamento de dados

## 🛠️ Stack Técnico

- **React Native 0.76** - Framework mobile
- **Expo 52** - Plataforma para desenvolvimento
- **TypeScript** - Type safety
- **Firebase** - Backend (Auth + Firestore)
- **Zustand** - State management
- **React Navigation** - Navegação
- **Async Storage** - Persistência local

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ e npm/yarn
- Expo CLI: `npm install -g expo-cli`
- Conta Firebase (opcional, para funcionalidades na nuvem)

### Setup Inicial

1. **Clone o repositório:**
   ```bash
   git clone <seu-repo>
   cd Figurinhas---Copa
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Configure as variáveis de ambiente:**
   ```bash
   cp .env.example .env.local
   ```
   Preencha as variáveis do Firebase em `.env.local` (opcional para usar apenas localmente)

4. **Inicie o servidor Expo:**
   ```bash
   npm start
   # ou
   expo start
   ```

5. **Escolha a plataforma:**
   - **iOS**: Pressione `i`
   - **Android**: Pressione `a`
   - **Web**: Pressione `w`

## 🚀 Como Usar

### Começar Colecionar
1. Abra o app e faça login (anônimo ou Google)
2. Navegue para "Álbum"
3. Clique em uma figurinha para adicionar à sua coleção
4. Marque como "Brilhante" se tiver o efeito especial

### Verificar Progresso
1. Vá para "Estatísticas"
2. Veja seu percentual de conclusão
3. Analise progresso por categoria
4. Leia os insights automáticos

### Fazer Trocas
1. Vá para "Trocas"
2. Compartilhe seu QR Code com amigos
3. Escaneie o QR Code do amigo
4. Compare coleções automaticamente
5. Veja figurinhas para dar e receber

### Gerenciar Dados
1. Vá para "Configurações"
2. Altere tema claro/escuro
3. Exporte seus dados (preparado para JSON)
4. Resete sua coleção quando quiser

## 📱 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Button.tsx
│   ├── Header.tsx
│   ├── ProgressBar.tsx
│   ├── StatCard.tsx
│   └── StickerCard.tsx
├── screens/            # Telas principais
│   ├── AlbumScreen.tsx
│   ├── StatsScreen.tsx
│   ├── TradeScreen.tsx
│   ├── SettingsScreen.tsx
│   └── LoginScreen.tsx
├── services/           # Lógica de negócio
│   ├── firebase.ts     # Configuração Firebase
│   ├── storage.ts      # AsyncStorage
│   ├── collectionService.ts # Lógica de coleção
├── hooks/              # Custom hooks
│   ├── useCollection.ts
│   ├── useAuth.ts
│   └── useTheme.ts
├── types/              # Tipos TypeScript
│   └── index.ts
├── data/               # Dados mockados
│   └── stickers.ts
└── App.tsx            # Componente raiz
```

## 🗄️ Estrutura Firebase

Para usar com Firebase, configure os seguintes bancos de dados:

```
Firestore Collections:
├── users/
│   └── {userId}/
│       ├── id: string
│       ├── email: string
│       ├── displayName: string
│       ├── photoUrl: string
│       ├── qrCodeData: string (JSON)
│       └── createdAt: timestamp

├── collections/
│   └── {userId}/
│       ├── stickers: {map}
│       ├── totalHave: number
│       ├── totalDuplicates: number
│       ├── totalBrilliant: number
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp

├── friends/
│   └── {userId}/
│       └── {friendId}/
│           ├── userId: string
│           ├── email: string
│           ├── displayName: string
│           └── addedAt: timestamp

└── trades/
    └── {tradeId}/
        ├── initiatorId: string
        ├── receiverId: string
        ├── initiatorStickers: array
        ├── receiverStickers: array
        ├── status: string
        ├── createdAt: timestamp
        └── completedAt: timestamp
```

## 🎨 Tema e Cores

- **Primária**: #007AFF (iOS Blue)
- **Sucesso**: #34C759 (Green)
- **Aviso**: #FF9500 (Orange)
- **Erro**: #FF3B30 (Red)
- **Ouro**: #FFD700 (Gold - para raras)

## 🧪 Dados de Teste

O app vem com dados mockados prontos:
- 980 figurinhas geradas automaticamente
- Distribuição realista de raridades
- Dados de exemplo para teste do sistema de trocas

## 🔄 Próximos Passos

### Implementações Futuras
- [ ] Integrar Firebase Authentication
- [ ] Sincronizar coleção com Firestore
- [ ] Implementar sistema real de trocas
- [ ] Scanner QR Code com câmera
- [ ] Notificações push
- [ ] Ranking de usuários
- [ ] Badges e achievements
- [ ] Sistema de missões
- [ ] Multiplayer challenges

## 📝 Configurar Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com)
2. Habilite:
   - Authentication (Google Sign-In)
   - Firestore Database
3. Copie suas credenciais para `.env.local`
4. Configure Firestore Rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    match /collections/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    match /friends/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

## 🐛 Troubleshooting

### App não inicia
- Certifique-se de ter Node.js 18+
- Limpe cache: `npm cache clean --force`
- Reinstale dependências: `rm -rf node_modules && npm install`

### Problemas com Expo
- Atualize Expo: `npm install -g expo@latest`
- Limpe build: `expo prebuild --clean`

### Erro de tipo TypeScript
- Execute: `npm run type-check`
- Verifique o arquivo `.d.ts` correspondente

## 📄 Licença

MIT - Desenvolvido por [Seu Nome]

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:
1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 💬 Suporte

Para dúvidas ou sugestões, abra uma issue no repositório.

---

**Desenvolvido com ❤️ para os apaixonados por futebol e figurinhas!** ⚽🌍
