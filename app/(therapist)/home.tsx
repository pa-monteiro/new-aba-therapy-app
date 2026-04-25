import { useAuth } from "@/context/auth-context";
import { useColors } from "@/hooks/useColors";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const DAYS_PT = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const MONTHS_PT = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

export default function HomeScreen() {
  const { currentUser, logout } = useAuth();
  const [bottomSheetVisible, setBottomSheetVisible] = useState(false);
  const router = useRouter();
console.log('currentUser', currentUser);
  const colors = useColors();
  const now = new Date();
  const dayName = DAYS_PT[now.getDay()];
  const dateStr = `${now.getDate()} de ${MONTHS_PT[now.getMonth()]}`;

  const handleLogout = () => {
    logout();
    router.replace("/(auth)");
  };

  const agendamentos = [
    { id: 1, hora: '14:30', fim: '15:30', nome: 'Pedro Gonçalo', programa: 'Comunicação Funcional' },
    { id: 2, hora: '16:00', fim: '17:00', nome: 'Maria Luiza', programa: 'Socialização' },
    { id: 3, hora: '17:15', fim: '18:15', nome: 'João Silva', programa: 'Habilidades Sociais' },
    { id: 4, hora: '18:30', fim: '19:30', nome: 'Beatriz Castro', programa: 'Imitação Motoras' },
    { id: 5, hora: '19:45', fim: '20:45', nome: 'Lucas Neto', programa: 'Tato de Objetos' },
  ];

  const proximoPaciente = { id: '1', nome: 'Pedro', sobrenome: 'Gonçalo' };

  // Mock: Pacientes frequentes (Ideia 5)
  const frequentes = [
    { id: '1', nome: 'Pedro', cor: '#ff2c2c' },
    { id: '2', nome: 'Maria', cor: '#3B82F6' },
    { id: '3', nome: 'João', cor: '#10B981' },
    { id: '4', nome: 'Bia', cor: '#F59E0B' },
  ];

  const iniciarSessao = (id: string) => {
    setBottomSheetVisible(false);
    // Navega para a tela do paciente passando o ID
    router.push(`/learner/${id}/start`);
  };


  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F6F8" />
      
    {/* HEADER COMPACTO */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brandText}>ABA Hub<Text style={styles.dot}>.</Text></Text>
          <Text style={styles.welcomeText}>Olá, Paloma</Text>
        </View>
        <TouchableOpacity style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarInitial}>P</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* FUNDO DA TELA EM CINZA CLARO PARA DESTACAR OS CARDS */}
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesContainer}>
          {frequentes.map((paciente) => (
            <TouchableOpacity key={paciente.id} style={styles.storyItem} onPress={() => iniciarSessao(paciente.id)}>
              <View style={[styles.storyAvatar, { borderColor: paciente.cor }]}>
                <Text style={styles.storyAvatarText}>{paciente.nome[0]}</Text>
              </View>
              <Text style={styles.storyName}>{paciente.nome}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        {/* CARD PRIMÁRIO: AÇÃO */}
     <View style={styles.smartButtonContainer}>
          <TouchableOpacity 
            style={styles.primaryActionCard} 
            activeOpacity={0.9}
            onPress={() => iniciarSessao(proximoPaciente.id)}
          >
            <View style={styles.primaryActionContent}>
              <Text style={styles.primaryActionTitle}>Iniciar Sessão</Text>
              <Text style={styles.primaryActionSub}>com {proximoPaciente.nome} {proximoPaciente.sobrenome}</Text>
            </View>
            <View style={styles.iconWrapper}>
              <Text style={styles.actionIcon}>▶</Text>
            </View>
          </TouchableOpacity>

          {/* IDEIA 2: Trigger para o Bottom Sheet de troca rápida */}
          <TouchableOpacity 
            style={styles.changePatientLink}
            onPress={() => setBottomSheetVisible(true)}
          >
            <Text style={styles.changePatientText}>Outro aprendiz chegou? Trocar paciente</Text>
          </TouchableOpacity>
        </View>

                {/* CARD AGRUPADO: AGENDA */}
       <View style={styles.groupCard}>
          <View style={styles.groupCardHeader}>
            <Text style={styles.groupCardTitle}>Agendamentos de Hoje</Text>
            <View >
               <Text style={styles.scrollIndicatorText}>Deslize para ver mais</Text>
            </View>
          </View>

          {/* ÁREA DE SCROLL LIMITADA */}
          <View style={styles.scrollAreaContainer}>
            <ScrollView 
              nestedScrollEnabled={true} 
              showsVerticalScrollIndicator={true}
              style={styles.innerScroll}
            >
              {agendamentos.map((item, index) => (
                <View key={item.id}>
                  <View style={styles.agendaRow}>
                   
                    <View style={styles.agendaContent}>
                      <Text style={styles.patientName}>{item.nome}</Text>
                    </View>
                    <View style={styles.timeBlock}>
                      <Text style={styles.timeTextBold}>{item.hora}</Text>
                      <Text style={styles.timeTextLight}>{item.fim}</Text>
                    </View>
                  </View>
                  {index < agendamentos.length - 1 && <View style={styles.divider} />}
                </View>
              ))}
            </ScrollView>
            </View>
        </View>


        {/* WIDGETS DE ALERTAS (Lado a Lado) */}
        <View style={styles.widgetsRow}>
          
          {/* Alerta 1: Relatórios */}
          <TouchableOpacity style={styles.widgetCard}>
            <View style={styles.widgetHeader}>
              <Text style={styles.widgetEmoji}>📝</Text>
              <View style={styles.badgeDanger}>
                <Text style={styles.badgeText}>Pendente</Text>
              </View>
            </View>
            <Text style={styles.widgetNumber}>4</Text>
            <Text style={styles.widgetLabel}>Relatórios para assinar</Text>
          </TouchableOpacity>

          {/* Alerta 2: Supervisão */}
          <TouchableOpacity style={styles.widgetCard}>
            <View style={styles.widgetHeader}>
              <Text style={styles.widgetEmoji}>👩‍🏫</Text>
              <View style={[styles.badgeDanger, {backgroundColor: '#FFF0F0'}]}>
                 <Text style={[styles.badgeText, {color: '#ff2c2c'}]}>Aviso</Text>
              </View>
            </View>
            <Text style={styles.widgetNumberTitle}>Supervisão</Text>
            <Text style={styles.widgetLabel}>Revisão de caso necessária</Text>
          </TouchableOpacity>

        </View>


        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6F8', // Cinza de fundo para os cards saltarem
  },
  dot: {
    color: '#ff2c2c',
  },
  scrollAreaContainer: {
    height: 230, // Altura fixa para mostrar aprox. 3 itens
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
    backgroundColor: '#F4F6F8',
  },
  welcomeText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  innerScroll: {
    flex: 1,
  },
  scrollIndicatorText: { fontSize: 11, color: '#ff2c2c', fontWeight: '600' },
  brandText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ff2c2c',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ff2c2c',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  avatarInitial: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  // CARD PRINCIPAL
  primaryActionCard: {
    backgroundColor: '#ff2c2c',
    borderRadius: 16,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    // Sombra para dar profundidade
    shadowColor: '#ff2c2c',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  avatarContainer: {},
  primaryActionContent: {
    flex: 1,
  },
  primaryActionTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  primaryActionSub: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionIcon: {
    color: '#FFF',
    fontSize: 16,
  },
  // WIDGETS DE ALERTA
  widgetsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  widgetCard: {
    backgroundColor: '#FFF',
    width: '48%', // Divide o espaço da tela
    padding: 16,
    borderRadius: 16,
    // Sombra suave e borda
    borderWidth: 1,
    borderColor: '#EAEAEA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  widgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  widgetEmoji: {
    fontSize: 22,
  },
  badgeDanger: {
    backgroundColor: '#ff2c2c',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  widgetNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  widgetNumberTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 2,
    marginTop: 8,
  },
  widgetLabel: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
  // CARD DA AGENDA
  groupCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  groupCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  groupCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  linkText: {
    color: '#ff2c2c',
    fontSize: 13,
    fontWeight: '600',
  },
  agendaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBlock: {
    width: 50,
  },
  timeTextBold: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  timeTextLight: {
    fontSize: 12,
    color: '#888',
  },
  agendaContent: {
    flex: 1,
    paddingHorizontal: 15,
  },
  patientName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  patientProgram: {
    fontSize: 13,
    color: '#666',
  },
  agendaButton: {
    backgroundColor: '#F4F6F8',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  agendaButtonText: {
    color: '#444',
    fontSize: 12,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 15,
  },
  storiesContainer: { paddingHorizontal: 20, marginBottom: 25 },
  storyItem: { alignItems: 'center', marginRight: 15 },
  storyAvatar: { width: 56, height: 56, borderRadius: 28, borderWidth: 2, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF' },
  storyAvatarText: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  storyName: { fontSize: 12, color: '#444', marginTop: 5, fontWeight: '600' },
  smartButtonContainer: { marginBottom: 30 },
  
  
  // TROCA RÁPIDA IDEIA 2
  changePatientLink: { marginTop: 12, alignItems: 'center' },
  changePatientText: { color: '#ff2c2c', fontSize: 13, fontWeight: '600', textDecorationLine: 'underline' },

  sectionHeader: { paddingHorizontal: 20, marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1a1a1a' },
  agendaCard: { marginHorizontal: 20, backgroundColor: '#FFF', borderRadius: 12, padding: 15, borderWidth: 1, borderColor: '#EAEAEA' },

  // BOTTOM SHEET
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalDismissArea: { flex: 1 },
  bottomSheet: { backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 40 },
  bottomSheetHandle: { width: 40, height: 4, backgroundColor: '#DDD', borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
  bottomSheetTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  bottomSheetItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  bottomSheetAvatar: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  bottomSheetName: { fontSize: 16, fontWeight: '600', color: '#1a1a1a' }
});