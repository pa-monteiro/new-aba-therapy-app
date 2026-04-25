import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet, Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function PatientDetail() {
  const router = useRouter();

  // Controle de quais áreas estão expandidas (iniciamos com a primeira aberta)
  const [areasExpandidas, setAreasExpandidas] = useState(['area_1']);

  const toggleArea = (idArea: string) => {
    setAreasExpandidas((prev) => 
      prev.includes(idArea) 
        ? prev.filter(id => id !== idArea) // Fecha se estiver aberta
        : [...prev, idArea]                // Abre se estiver fechada
    );
  };

  // Mock de dados organizados por áreas
  const areasDeEnsino = [
    {
      id: 'area_1',
      nome: 'Comunicação Funcional',
      icone: '💬',
      programas: [
        { id: 'p1', titulo: 'Tato de Objetos', alvo: 'Nomear 5 animais', progresso: 80 },
        { id: 'p2', titulo: 'Mando com Contato Visual', alvo: 'Pedir itens de preferência', progresso: 30 },
      ]
    },
    {
      id: 'area_2',
      nome: 'Habilidades Motoras',
      icone: '🏃‍♂️',
      programas: [
        { id: 'p3', titulo: 'Imitação Motora Fina', alvo: 'Pinça e apontar', progresso: 100 }, // Concluído
        { id: 'p4', titulo: 'Seguimento de Instruções', alvo: 'Sentar, levantar, bater palma', progresso: 60 },
      ]
    },
    {
      id: 'area_3',
      nome: 'Socialização',
      icone: '🤝',
      programas: [
        { id: 'p5', titulo: 'Atenção Compartilhada', alvo: 'Olhar para onde o outro aponta', progresso: 15 },
      ]
    }
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sessão Ativa</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* INFO DO PACIENTE */}
        <View style={styles.profileSection}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarLargeText}>P</Text>
          </View>
          <Text style={styles.patientName}>Pedro Gonçalo</Text>
          <Text style={styles.patientAge}>5 anos • TEA Nível 1</Text>
        </View>

        {/* LISTA DE PROGRAMAS (ACCORDION POR ÁREAS) */}
        <View style={styles.programsContainer}>
          <Text style={styles.sectionHeader}>Programas Disponíveis</Text>

          {areasDeEnsino.map((area) => {
            const isExpanded = areasExpandidas.includes(area.id);
            
            return (
              <View key={area.id} style={styles.areaContainer}>
                
                {/* CABEÇALHO DA ÁREA (Botão de Expandir) */}
                <TouchableOpacity 
                  style={[styles.areaHeader, isExpanded && styles.areaHeaderActive]} 
                  onPress={() => toggleArea(area.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.areaTitleRow}>
                    <Text style={styles.areaIcon}>{area.icone}</Text>
                    <Text style={styles.areaTitle}>{area.nome}</Text>
                  </View>
                  <View style={styles.areaActionRow}>
                    <Text style={styles.programCount}>{area.programas.length} progs</Text>
                    <Text style={styles.chevronIcon}>{isExpanded ? '▲' : '▼'}</Text>
                  </View>
                </TouchableOpacity>

                {/* CONTEÚDO DA ÁREA (Lista de Programas) */}
                {isExpanded && (
                  <View style={styles.programList}>
                    {area.programas.map((prog) => (
                      <TouchableOpacity key={prog.id} style={styles.programCard} activeOpacity={0.8} onPress={() => router.push(`/(therapist)/program/${prog.id}`)}>
                        
                        <View style={styles.programInfo}>
                          <Text style={styles.programTitle}>{prog.titulo}</Text>
                          <Text style={styles.programTarget}>Alvo: {prog.alvo}</Text>
                          
                          {/* BARRA DE PROGRESSO */}
                          <View style={styles.progressContainer}>
                            <View style={styles.progressBarBg}>
                              <View 
                                style={[
                                  styles.progressBarFill, 
                                  { width: `${prog.progresso}%` },
                                  prog.progresso === 100 && { backgroundColor: '#10B981' } // Fica verde se 100%
                                ]} 
                              />
                            </View>
                            <Text style={styles.progressText}>{prog.progresso}%</Text>
                          </View>
                        </View>

                        <View style={styles.playButtonWrapper}>
                          <Text style={styles.playIcon}>▶</Text>
                        </View>

                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F6F8' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#EAEAEA' },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  backIcon: { fontSize: 24, color: '#1a1a1a' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#1a1a1a' },
  placeholder: { width: 40 },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  
  profileSection: { alignItems: 'center', marginBottom: 25 },
  avatarLarge: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#ff2c2c', justifyContent: 'center', alignItems: 'center', marginBottom: 12, elevation: 3 },
  avatarLargeText: { fontSize: 28, fontWeight: 'bold', color: '#FFF' },
  patientName: { fontSize: 20, fontWeight: 'bold', color: '#1a1a1a' },
  patientAge: { fontSize: 14, color: '#666', marginTop: 4 },

  programsContainer: { flex: 1 },
  sectionHeader: { fontSize: 13, fontWeight: 'bold', color: '#888', marginBottom: 15, textTransform: 'uppercase' },

  // ESTILOS DO ACCORDION (Áreas)
  areaContainer: { marginBottom: 12, backgroundColor: '#FFF', borderRadius: 12, borderWidth: 1, borderColor: '#EAEAEA', overflow: 'hidden' },
  areaHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#FFF' },
  areaHeaderActive: { backgroundColor: '#FFF5F5', borderBottomWidth: 1, borderBottomColor: '#FFE3E3' }, // Leve destaque vermelho quando aberto
  areaTitleRow: { flexDirection: 'row', alignItems: 'center' },
  areaIcon: { fontSize: 18, marginRight: 10 },
  areaTitle: { fontSize: 15, fontWeight: 'bold', color: '#1a1a1a' },
  areaActionRow: { flexDirection: 'row', alignItems: 'center' },
  programCount: { fontSize: 12, color: '#888', marginRight: 10 },
  chevronIcon: { fontSize: 12, color: '#ff2c2c' },

  // ESTILOS DOS PROGRAMAS
  programList: { padding: 12, backgroundColor: '#FAFAFA' },
  programCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 10, padding: 15, marginBottom: 8, borderWidth: 1, borderColor: '#F0F0F0', elevation: 1 },
  programInfo: { flex: 1, paddingRight: 15 },
  programTitle: { fontSize: 15, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 4 },
  programTarget: { fontSize: 12, color: '#666', marginBottom: 12 },
  
  // BARRA DE PROGRESSO
  progressContainer: { flexDirection: 'row', alignItems: 'center' },
  progressBarBg: { flex: 1, height: 6, backgroundColor: '#EAEAEA', borderRadius: 3, marginRight: 10 },
  progressBarFill: { height: 6, backgroundColor: '#ff2c2c', borderRadius: 3 },
  progressText: { fontSize: 11, fontWeight: 'bold', color: '#888', width: 30, textAlign: 'right' },

  // BOTÃO PLAY
  playButtonWrapper: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#FFE3E3' },
  playIcon: { color: '#ff2c2c', fontSize: 16, marginLeft: 2 } // marginLeft compensa visualmente o ícone de play
});