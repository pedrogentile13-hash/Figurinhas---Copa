# ⚡ Quick Start - Figurinhas Copa 2026

Comece em 3 minutos! 🚀

## 1️⃣ Instalar Dependências

```bash
npm install
```

## 2️⃣ Iniciar o Dev Server

```bash
npm start
```

Você verá um QR code no terminal.

## 3️⃣ Abrir no Device

### iOS
```bash
npm run ios
```

### Android
```bash
npm run android
```

### Web
```bash
npm run web
```

## 🎮 Testar o App

1. **Tela de Login**: Clique em "Começar Agora (Anônimo)"
2. **Álbum**: Veja o grid de figurinhas
   - Clique em qualquer figurinha
   - Adicione à sua coleção
   - Marque como "Brilhante" se quiser
3. **Estatísticas**: Veja seu progresso
4. **Trocas**: Visualize o sistema de trocas
5. **Configurações**: Mude tema e mais

## 📝 Primeiras Mudanças

### Adicionar Nova Figurinha Especial

Edite `src/data/stickers.ts`:

```typescript
const especiais: Sticker[] = [
  // ... existentes
  { 
    id: id++, 
    number: 6, 
    name: 'Sua Nova Figurinha',
    category: 'especiais',
    imageUrl: 'url',
    rarity: 'rara' 
  }
];
```

### Mudar Cores do Tema

Edite `src/hooks/useTheme.ts`:

```typescript
const lightTheme = {
  colors: {
    primary: '#007AFF', // ← Mude para sua cor
    // ...
  }
};
```

### Adicionar Novo Componente

1. Crie em `src/components/MeuComponente.tsx`
2. Importe onde precisa
3. Use o padrão existente

## 🔧 Troubleshooting Rápido

| Problema | Solução |
|----------|---------|
| "Module not found" | `npm install` |
| Metro fica travado | `npm start --reset-cache` |
| Port 8081 já em uso | Encerre outro Expo ou use `expo start --port 8082` |
| Erro de tipo TS | `npm run type-check` |

## 📚 Estrutura em 30 Segundos

```
src/
├── screens/        ← Telas principais (5 telas)
├── components/     ← UI reutilizável (5 componentes)
├── hooks/          ← Estado com Zustand (3 stores)
├── services/       ← Lógica (firebase, storage, collection)
├── data/           ← 980 figurinhas mockadas
└── types/          ← TypeScript definitions
```

## 🎯 Próximos Passos

1. **Integrar Firebase**
   - Leia: `docs/FIREBASE_SETUP.md`
   - Configure credenciais em `.env.local`
   - Ative sync em `src/hooks/useCollection.ts`

2. **Implementar Scanner QR**
   - Já tem import em `TradeScreen.tsx`
   - Instale: `expo install expo-barcode-scanner`

3. **Customizar Design**
   - Edite cores em `useTheme.ts`
   - Adicione ícones em componentes
   - Customize fonts em `app.json`

## 💡 Tips de Desenvolvimento

### Hot Reload
Salve arquivo = atualiza app automaticamente ✨

### Debug
```bash
# Abra React DevTools
npm install -g react-devtools
react-devtools
```

### Componente Novo
Copie estrutura de `src/components/Button.tsx`

### Tela Nova
Copie estrutura de `src/screens/AlbumScreen.tsx`

## 🚀 Deploy Rápido (Local)

```bash
# Android
eas build --platform android --local

# iOS  
eas build --platform ios --simulator
```

## 📖 Documentação Completa

- **README.md** - Guia completo
- **CLAUDE.md** - Arquitetura técnica
- **docs/FIREBASE_SETUP.md** - Configurar backend
- **docs/DEPLOYMENT.md** - Publicar nas lojas

## ❓ Precisa de Ajuda?

1. Leia o comentário no arquivo
2. Veja exemplos similares no projeto
3. Consulte CLAUDE.md
4. Verifique React Native docs

---

**Agora é só codar! Boa sorte! 🎉**
