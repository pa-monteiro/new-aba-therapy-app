import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TherapistLayout() {
  return (
    <Tabs
      screenOptions={{
        // Esconde o cabeçalho padrão para usar o nosso customizado no home.tsx
        headerShown: false,
        
        // Cor do ícone/texto quando a aba está ativa (O seu vermelho)
        tabBarActiveTintColor: '#ff2c2c',
        
        // Cor do ícone/texto inativo (Cinza)
        tabBarInactiveTintColor: '#888',
        
        // Estilização da barra em si
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#F0F0F0',
          height: 80, // Dá um respiro bom na altura
          paddingBottom: 8,
          paddingTop: 8,
          justifyContent: 'center',
          alignItems: 'center',         
        },
        // Remove a cor de fundo cinza ao clicar (no Android)
        tabBarItemStyle: {
          borderRadius: 10,                 
        }
      }}
    >
      {/* ABA 1: O SEU DASHBOARD */}
      <Tabs.Screen
        name="home" // Tem que ser EXATAMENTE o nome do seu arquivo (home.tsx)
        options={{
          tabBarLabel: 'Início',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      {/* ABA 2: AGENDA */}
      <Tabs.Screen
        name="agenda" // Arquivo agenda.tsx
        options={{
          tabBarLabel: 'Agenda',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" size={size} color={color} />
          ),
        }}
      />

      {/* ABA 3: APRENDIZES / PACIENTES */}
      <Tabs.Screen
        name="clients" // Arquivo clients.tsx
        options={{
          tabBarLabel: 'Aprendizes',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people-outline" size={size} color={color} />
          ),
        }}
      />

      {/* ABA 4: PERFIL */}
      <Tabs.Screen
        name="profile" // Arquivo profile.tsx
        options={{
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />

      {/* SCREEN OCULTA: LEARNER */}
      <Tabs.Screen
        name="learner/[id]/start"
        options={{
          tabBarButton: () => null, // Esconde o ícone da aba
          headerShown: false,
        }}
      />
    </Tabs>
  );
}
