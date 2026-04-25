# 🏗️ Arquitetura Escalável - API por Features

## 📁 Estrutura de Pastas

```
services/api/
├── index.ts              # Exporta todos os APIs
├── auth.ts               # API de autenticação
├── patients.ts           # API de pacientes
├── appointments.ts       # API de compromissos
└── sessions.ts           # API de sessões

mocks/data/
├── users.json           # Mock data de usuários
├── patients.json        # Mock data de pacientes
├── appointments.json    # Mock data de compromissos
└── sessions.json        # Mock data de sessões

hooks/
└── useAPI.ts            # Hooks customizados para dados
```

---

## 🎯 Vantagens da Nova Arquitetura

### ✅ **Escalabilidade**
- Cada feature tem seu próprio arquivo
- Fácil adicionar novos endpoints
- Sem duplicação de código

### ✅ **Manutenibilidade**
- Responsabilidade única por arquivo
- Logs específicos para cada API
- Fácil debugar

### ✅ **Reutilizabilidade**
- Hooks customizados podem ser usados em qualquer componente
- APIs podem ser importadas diretamente
- Sem necessidade de Context Provider

### ✅ **Testabilidade**
- Cada API é independente
- Fácil fazer mocking
- Endpoints bem definidos

---

## 🔧 Como Usar

### **Opção 1: Usar Hooks (Recomendado)**

```typescript
import { useAppointments, usePatients, useSessions } from "@/hooks/useAPI";

export default function MeuComponente() {
  const { appointments, isLoading, error } = useAppointments();
  const { patients } = usePatients();
  const { sessions } = useSessions();

  if (isLoading) return <Text>Carregando...</Text>;
  if (error) return <Text>Erro: {error.message}</Text>;

  return (
    <View>
      {appointments.map((apt) => (
        <Text key={apt.id}>{apt.patientName}</Text>
      ))}
    </View>
  );
}
```

### **Opção 2: Usar APIs Diretamente**

```typescript
import { appointmentsAPI, patientsAPI } from "@/services/api";

export default function MeuComponente() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await appointmentsAPI.getAll();
      setAppointments(data);
    };
    load();
  }, []);

  return (
    <View>
      {appointments.map((apt) => (
        <Text key={apt.id}>{apt.patientName}</Text>
      ))}
    </View>
  );
}
```

---

## 📡 Endpoints Disponíveis

### **Patients API** (`services/api/patients.ts`)
```typescript
patientsAPI.getAll()              // GET /api/patients
patientsAPI.getById(id)           // GET /api/patients/:id
patientsAPI.create(patient)       // POST /api/patients
patientsAPI.update(patient)       // PUT /api/patients/:id
patientsAPI.delete(id)            // DELETE /api/patients/:id
patientsAPI.getPatientStats(id)   // Calcula stats do paciente
```

### **Appointments API** (`services/api/appointments.ts`)
```typescript
appointmentsAPI.getAll()          // GET /api/appointments
appointmentsAPI.getById(id)       // GET /api/appointments/:id
appointmentsAPI.create(apt)       // POST /api/appointments
appointmentsAPI.update(apt)       // PUT /api/appointments/:id
appointmentsAPI.delete(id)        // DELETE /api/appointments/:id
appointmentsAPI.updateStatus(id)  // PATCH /api/appointments/:id/status
```

### **Sessions API** (`services/api/sessions.ts`)
```typescript
sessionsAPI.getAll()              // GET /api/sessions
sessionsAPI.getById(id)           // GET /api/sessions/:id
sessionsAPI.create(session)       // POST /api/sessions
sessionsAPI.update(session)       // PUT /api/sessions/:id
sessionsAPI.delete(id)            // DELETE /api/sessions/:id
sessionsAPI.getForPatient(id)     // GET /api/sessions?patientId=:id
sessionsAPI.getForProgram(id)     // GET /api/sessions?patientId=:id&programId=:id
```

### **Auth API** (`services/api/auth.ts`)
```typescript
authAPI.login(email, password)    // POST /api/auth/login
authAPI.getUsers()                // GET /api/users
authAPI.getUserByEmail(email)     // GET /api/users/email/:email
authAPI.getCurrentUser()          // GET /api/auth/me
authAPI.logout()                  // POST /api/auth/logout
```

---

## 📊 Fluxo de Dados

```
┌─────────────────────────────────────────────┐
│      Componente (e.g., AgendaScreen)       │
└────────────────┬────────────────────────────┘
                 │ usa
                 ▼
┌─────────────────────────────────────────────┐
│  Hook (e.g., useAppointments)              │
│  - Gerencia estado (loading, error)        │
│  - Faz fetch inicial                       │
│  - Oferece refetch()                       │
└────────────────┬────────────────────────────┘
                 │ chama
                 ▼
┌─────────────────────────────────────────────┐
│  API Feature (e.g., appointmentsAPI)       │
│  - Requisição HTTP com axios               │
│  - Logs específicos                        │
│  - Error handling                          │
└────────────────┬────────────────────────────┘
                 │ usa
                 ▼
┌─────────────────────────────────────────────┐
│  axios instance (config.API_URL)           │
│  - Interceptadores de request/response     │
└────────────────┬────────────────────────────┘
                 │ requisição para
                 ▼
┌─────────────────────────────────────────────┐
│  MSW (Mock Service Worker)                 │
│  - Intercepta http://localhost:3000        │
│  - Handler retorna dados do JSON           │
│  - Simula delays de rede                   │
└────────────────┬────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────┐
│  Response volta ao componente              │
│  - Atualiza estado                         │
│  - Re-renderiza                            │
└─────────────────────────────────────────────┘
```

---

## 🎨 Exemplo Completo

```typescript
// components/PatientsList.tsx
import { usePatients } from "@/hooks/useAPI";
import { patientsAPI } from "@/services/api";
import { View, Text } from "react-native";

export default function PatientsList() {
  const { patients, isLoading, error, refetch } = usePatients();

  if (isLoading) return <Text>Carregando pacientes...</Text>;
  if (error) return <Text>Erro: {error.message}</Text>;

  const handleAddPatient = async () => {
    const newPatient = {
      id: "p4",
      name: "Novo Paciente",
      age: 8,
      diagnosis: "TEA Nível 1",
      therapistNotes: "...",
      therapistId: "u1",
      createdAt: new Date().toISOString(),
      programs: [],
    };

    await patientsAPI.create(newPatient);
    refetch(); // Recarregar lista
  };

  return (
    <View>
      {patients.map((patient) => (
        <View key={patient.id}>
          <Text>{patient.name}</Text>
          <Text>{patient.diagnosis}</Text>
        </View>
      ))}
    </View>
  );
}
```

---

## 🔌 Adicionar Nova Feature

### 1. Criar arquivo de dados mock
```json
// mocks/data/reports.json
{
  "reports": [...]
}
```

### 2. Criar API feature
```typescript
// services/api/reports.ts
import axios from "axios";
import { config } from "@/config";

const axiosInstance = axios.create({
  baseURL: config.API_URL,
  timeout: config.REQUEST_TIMEOUT,
});

export const reportsAPI = {
  async getAll() { ... },
  async getById(id) { ... },
  // ... outros métodos
};
```

### 3. Exportar no index
```typescript
// services/api/index.ts
export { reportsAPI } from "./reports";
```

### 4. Criar hook (opcional)
```typescript
// hooks/useAPI.ts
export function useReports() {
  const [reports, setReports] = useState([]);
  // ... implementação similar aos outros
}
```

### 5. Adicionar handlers do MSW
```typescript
// mocks/handlers.ts
import reportsData from "./data/reports.json";
let reports = reportsData.reports;

export const handlers = [
  http.get("/api/reports", () => {
    return HttpResponse.json(reports);
  }),
  // ... outros handlers
];
```

---

## ✅ Checklist de Migrações Completas

- ✅ Removido DataContext
- ✅ Separadas APIs por features
- ✅ Criados JSONs com dados mock
- ✅ MSW agora carrega dados dos JSONs
- ✅ Hooks customizados para cada feature
- ✅ Componentes atualizados para usar novos hooks

---

## 📚 Próximos Passos

1. **Conectar a API Real**
   - Mudar `config.API_URL` em `config/index.ts`
   - MSW continuará funcionando para testes

2. **Adicionar Validação**
   - Use Zod ou Yup para validar responses
   - Adicione em cada API feature

3. **Implementar Cache**
   - React Query ou SWR
   - Integre com os hooks

4. **Testes Automatizados**
   - MSW continua funcionando para testes
   - Mock os dados facilmente
