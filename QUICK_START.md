# ⚡ Quick Start - MSW + Axios

## 1️⃣ Verificar se as dependências estão instaladas

```bash
npm list axios msw
```

Se não estiverem, instale:
```bash
npm install axios msw
```

## 2️⃣ Rodar a aplicação

```bash
# Iniciar Expo
npx expo start

# No terminal que abrir, escolha a plataforma:
# w = Web (recomendado para testar MSW)
# i = iOS (simulador)
# a = Android (emulador)
```

## 3️⃣ Observar o fluxo

Abra o console do Expo (pressionar `j` no terminal ou abrir DevTools no navegador).

Você verá algo assim:

```
🚀 Inicializando MSW...
✅ MSW iniciado!

📦 DataContext: Iniciando carregamento de dados da API...
🔄 Buscando dados da API...

📡 MSW: GET /api/patients
📤 API Request: GET /api/patients
📥 API Response: 200 /api/patients

📡 MSW: GET /api/sessions
📤 API Request: GET /api/sessions
📥 API Response: 200 /api/sessions

📡 MSW: GET /api/appointments
📤 API Request: GET /api/appointments
📥 API Response: 200 /api/appointments

✅ Dados recebidos da API: {
  pacientes: 3,
  sessões: 6,
  compromissos: 4
}
💾 Dados salvos no storage local
✨ DataContext: Carregamento concluído!

🔍 AgendaScreen - isLoading: false appointments count: 4
```

## 4️⃣ Verificar na tela

1. Faça login como **Dra. Ana Silva** (terapeuta)
   - Email: `ana@email.com`
   - Qualquer senha

2. Você deve ver:
   - ✅ Nome dos pacientes na agenda
   - ✅ Horários das sessões
   - ✅ Status de cada compromisso
   - ✅ Estatísticas (Total, Pendentes, Concluídas)

## 5️⃣ Entender a arquitetura

```
App
├── _layout.tsx
│   └── Inicializa MSW
│   └── DataProvider (carrega dados da API)
│
├── context/DataContext.tsx
│   └── useData() - Hook para acessar dados
│   └── Chama services/api.ts
│
├── services/api.ts
│   └── Usa axios para fazer requisições
│   └── Requisições para http://localhost:3000/api/*
│
└── mocks/
    ├── handlers.ts - Define os endpoints
    ├── server.ts - Configura o servidor MSW
    └── init.ts - Inicializa MSW no app
```

## 6️⃣ Testar mudanças

### Modificar dados MOCK

Edit `mocks/handlers.ts`:

```typescript
const MOCK_APPOINTMENTS: Appointment[] = [
  { 
    id: "a1", 
    patientId: "p1", 
    patientName: "Lucas Ferreira", 
    time: "10:00",  // ← Mude o horário
    // ... resto dos dados
  },
];
```

Salve e a app recarregará automaticamente (hot reload).

### Adicionar novo paciente

No `DataContext`, chame:

```typescript
const { addPatient } = useData();

const newPatient: Patient = {
  id: "p4",
  name: "Novo Paciente",
  age: 8,
  // ... outros dados
};

await addPatient(newPatient);
```

MSW interceptará, salvará em memória e retornará. O estado será atualizado.

## 7️⃣ Troubleshooting

### "Dados não aparecem na tela"

1. Abra o console (DevTools)
2. Procure por logs com 🚀 🔄 📡
3. Se não aparecer, MSW não inicializou
4. Verifique se as dependências estão instaladas

### "Erro ao fazer requisições"

```bash
# Limpar cache
npm cache clean --force
rm -rf node_modules
npm install

# Reiniciar Expo
pkill -f "expo start"
npx expo start
```

### "MSW não intercepta requisições"

Isso é esperado em iOS/Android nativo. Para testar:
1. Use `npx expo start` e escolha `w` (Web)
2. Web usa o runtime do navegador, onde MSW funciona perfeitamente

## 8️⃣ Próximo: Conectar a API real

Quando tiver uma API real pronta:

1. Edit `config/index.ts`:
```typescript
API_URL: "https://sua-api-real.com"
```

2. MSW continuará funcionando para testes
3. Em produção, apenas axios será usado

---

## ✅ Se tudo funcionou

Você agora tem:
- ✅ Mock API funcionando
- ✅ Dados sendo requisitados via axios
- ✅ MSW interceptando as requisições
- ✅ Fallback para AsyncStorage
- ✅ Console logs para debug
- ✅ Pronto para conectar a API real

🎉 **Parabéns! Seu app agora funciona como se tivesse uma API real!**
