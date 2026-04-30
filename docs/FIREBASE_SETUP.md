# 🔥 Configuração Firebase

Guia passo a passo para configurar Firebase no projeto Figurinhas Copa 2026.

## 1. Criar Projeto Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com)
2. Clique em "Criar projeto"
3. Nome: `figurinhas-copa-2026`
4. Desabilite Google Analytics (opcional)
5. Clique em "Criar"

## 2. Habilitar Serviços

### Authentication

1. Vá para **Authentication** no menu esquerdo
2. Clique em **Get Started**
3. Habilite:
   - **Email/Password**: Sign in method
   - **Google**: Social sign-in
4. Configure sua conta Google de desenvolvedor

### Firestore Database

1. Vá para **Firestore Database**
2. Clique em **Create Database**
3. Escolha:
   - **Localização**: us-central1
   - **Modo**: Start in test mode (depois ajuste segurança)
4. Clique em **Create**

## 3. Obter Credenciais

1. Vá para **Project Settings** (ícone de engrenagem)
2. Clique em **General**
3. Procure por **Your apps** > **Web**
4. Copie o objeto `firebaseConfig`:

```javascript
{
  apiKey: "AIzaSy...",
  authDomain: "figurinhas-copa-2026.firebaseapp.com",
  projectId: "figurinhas-copa-2026",
  storageBucket: "figurinhas-copa-2026.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcd1234..."
}
```

## 4. Configurar Variáveis de Ambiente

1. Crie arquivo `.env.local` na raiz do projeto
2. Adicione as variáveis:

```bash
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSy...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=figurinhas-copa-2026.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=figurinhas-copa-2026
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=figurinhas-copa-2026.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcd1234...
```

## 5. Configurar Firestore Rules

Vá para **Firestore Database** > **Rules** e configure:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Usuários - acesso somente aos próprios dados
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }

    // Coleções - acesso somente aos próprios dados
    match /collections/{userId} {
      allow read, write: if request.auth.uid == userId;
    }

    // Amigos - acesso somente aos próprios dados
    match /friends/{userId}/{document=**} {
      allow read, write: if request.auth.uid == userId;
    }

    // Trocas - ambos os usuários envolvidos podem acessar
    match /trades/{tradeId} {
      allow read: if request.auth.uid == resource.data.initiatorId
                  || request.auth.uid == resource.data.receiverId;
      allow create: if request.auth.uid == request.resource.data.initiatorId;
      allow update: if request.auth.uid == resource.data.initiatorId
                    || request.auth.uid == resource.data.receiverId;
    }
  }
}
```

## 6. Configurar Google Sign-In

1. No Firebase Console, vá para **Authentication** > **Sign-in method**
2. Clique em **Google**
3. Habilite e configure:
   - **Project support email**: seu email
   - **OAuth consent screen**: Configure seu nome de app e logo

4. (Para Expo) Obtenha Google Client ID:
   - No Google Cloud Console, vá para **Credentials**
   - Procure por **OAuth 2.0 Client IDs** > **Web Client**
   - Copie o Client ID

5. Adicione à variável de ambiente:

```bash
EXPO_PUBLIC_GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
```

## 7. Estrutura Firestore

Execute esta query no Firestore Console para criar a estrutura inicial:

### Collections Necessárias

Crie as seguintes collections (vazias):
- `users` - Documentos de usuários
- `collections` - Álbuns/coleções de figurinhas
- `friends` - Listas de amigos
- `trades` - Histórico de trocas

### Documento de Exemplo - Usuario

```json
{
  "id": "user123",
  "email": "user@example.com",
  "displayName": "João Silva",
  "photoUrl": "https://example.com/photo.jpg",
  "qrCodeData": "{\"userId\":\"user123\",\"email\":\"user@example.com\"}",
  "createdAt": 1651234567890
}
```

### Documento de Exemplo - Coleção

```json
{
  "userId": "user123",
  "stickers": {
    "0": {
      "stickerId": 0,
      "have": 1,
      "duplicates": 0,
      "hasBrilliant": false,
      "markedAt": 1651234567890
    }
  },
  "totalHave": 1,
  "totalDuplicates": 0,
  "totalBrilliant": 0,
  "createdAt": 1651234567890,
  "updatedAt": 1651234567890
}
```

## 8. Implementar no Código

Atualize `src/services/firebase.ts` com as variáveis:

```typescript
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID
};
```

## 9. Atualizar Hooks

Implemente as funções de sync em `src/hooks/useCollection.ts`:

```typescript
syncToCloud: async () => {
  const { collection } = get();
  if (!collection) return;
  
  const docRef = doc(db, 'collections', collection.userId);
  await setDoc(docRef, collection);
}
```

## 10. Testar Conexão

1. Faça login no app
2. Adicione uma figurinha
3. Verifique se apareceu no Firestore Console
4. Abra o app em outro dispositivo e veja sincronização

## Troubleshooting

### "Permission denied"
- Verifique se as Firestore Rules estão corretas
- Certifique-se de estar autenticado como o usuário correto

### "Module not found: firebase"
```bash
npm install firebase
```

### Credenciais inválidas
- Regenere as credenciais no Firebase Console
- Certifique-se de adicionar `EXPO_PUBLIC_` como prefixo

### Email já existe
- É normal em testes. Use emails diferentes em cada teste.

## Segurança em Produção

Antes de publicar:

1. **Mude o Firestore para modo de produção**:
   ```firestore
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if false;
       }
     }
   }
   ```
   E configure as regras corretamente.

2. **Restrinja API Keys**:
   - No Google Cloud Console
   - Selecione a API Key
   - Restrinja para Expo/Android/iOS apps

3. **Configure reCAPTCHA** para prevenir abuso

## Próximos Passos

1. Implementar Firestore listeners para sync em tempo real
2. Adicionar Cloud Functions para validar trocas
3. Configurar Analytics para acompanhar uso
4. Implementar Firestore backups automáticos

## Recursos Úteis

- [Firebase Console](https://console.firebase.google.com)
- [Firebase Docs](https://firebase.google.com/docs)
- [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)

---

**Última atualização**: 2026-04-30
