import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  StyleSheet, Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function ExecucaoPrograma() {
  const router = useRouter();

  // Mock do programa selecionado
  const programa = {
    titulo: 'Tato de Objetos',
    alvo: 'Nomear 5 animais'
  };

  const MIN_TENTATIVAS = 5;
  const MAX_TENTATIVAS = 9;

  // Estado que guarda as tentativas realizadas
  const [tentativas, setTentativas] = useState<string[]>([]);

  // Opções de níveis de ajuda (Prompt Hierarchy)
  const niveisAjuda = [
    { id: 'E', label: 'Erro', cor: '#ff2c2c' },          // Vermelho
    { id: 'I', label: 'Independente', cor: '#10B981' },    // Verde
    { id: 'AV', label: 'Ajuda Verbal', cor: '#3B82F6' },   // Azul
    { id: 'AP', label: 'Ajuda Parcial', cor: '#F59E0B' },  // Laranja
    { id: 'AT', label: 'Ajuda Total', cor: '#8B5CF6' },    // Roxo
  ];

  // Função para registrar um clique
  const registrarTentativa = (nivel: { id: string }) => {
    if (tentativas.length < MAX_TENTATIVAS) {
      setTentativas([...tentativas, nivel.id]);
    }
  };

  // Função para apagar o último clique em caso de erro
  const desfazerUltima = () => {
    setTentativas(tentativas.slice(0, -1));
  };

  // Função para salvar e voltar
  const finalizarPrograma = () => {
    if (tentativas.length >= MIN_TENTATIVAS) {
      // Aqui entraria a sua lógica de salvar na API/AWS
      Alert.alert('Sucesso', 'Dados registrados com sucesso!');
      router.back();
    }
  };

  const isMinimoAtingido = tentativas.length >= MIN_TENTATIVAS;
  const isMaximoAtingido = tentativas.length >= MAX_TENTATIVAS;

  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* HEADER SIMPLIFICADO */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Coleta de Dados</Text>
        <TouchableOpacity onPress={desfazerUltima} disabled={tentativas.length === 0}>
          <Text style={[styles.undoText, tentativas.length === 0 && { opacity: 0.3 }]}>
            ↩ Desfazer
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        
        {/* INFO DO PROGRAMA */}
        <View style={styles.programInfoCard}>
          <Text style={styles.programTitle}>{programa.titulo}</Text>
          <Text style={styles.programTarget}>Alvo: {programa.alvo}</Text>
        </View>

        {/* TIMELINE DE TENTATIVAS */}
        <View style={styles.timelineSection}>
          <Text style={styles.timelineTitle}>
            Tentativa {tentativas.length + 1 > MAX_TENTATIVAS ? MAX_TENTATIVAS : tentativas.length + 1}
            <Text style={styles.timelineSubtitle}> (Mínimo: {MIN_TENTATIVAS} / Máximo: {MAX_TENTATIVAS})</Text>
          </Text>
          
          <View style={styles.dotsContainer}>
            {/* Renderiza 9 "bolinhas" como placeholders */}
            {[...Array(MAX_TENTATIVAS)].map((_, index) => {
              const tentativaRegistrada = tentativas[index];
              const nivel = niveisAjuda.find(n => n.id === tentativaRegistrada);

              return (
                <View 
                  key={index} 
                  style={[
                    styles.dot,
                    tentativaRegistrada && { backgroundColor: nivel?.cor, borderColor: nivel?.cor },
                    index === tentativas.length && styles.dotActive // Destaca a bolinha atual
                  ]}
                >
                  {tentativaRegistrada && (
                    <Text style={styles.dotText}>{tentativaRegistrada}</Text>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {/* GRID DE BOTÕES DE COLETA */}
        <View style={styles.buttonsGrid}>
          {niveisAjuda.map((nivel) => (
            <TouchableOpacity
              key={nivel.id}
              style={[
                styles.actionButton,
                { borderColor: nivel.cor },
                isMaximoAtingido && styles.actionButtonDisabled
              ]}
              onPress={() => registrarTentativa(nivel)}
              disabled={isMaximoAtingido}
              activeOpacity={0.7}
            >
              <Text style={[styles.actionButtonId, { color: nivel.cor }]}>
                {nivel.id}
              </Text>
              <Text style={styles.actionButtonLabel}>{nivel.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.spacer} />

        {/* BOTÃO FINALIZAR */}
        <TouchableOpacity 
          style={[styles.finishButton, !isMinimoAtingido && styles.finishButtonDisabled]}
          onPress={finalizarPrograma}
          disabled={!isMinimoAtingido}
        >
          <Text style={styles.finishButtonText}>
            {isMinimoAtingido ? 'Finalizar e Salvar' : `Faltam ${MIN_TENTATIVAS - tentativas.length} tentativas`}
          </Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F6F8' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#EAEAEA' },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
  backIcon: { fontSize: 24, color: '#1a1a1a' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#1a1a1a' },
  undoText: { fontSize: 14, color: '#ff2c2c', fontWeight: 'bold' },
  
  container: { flex: 1, padding: 20 },
  
  programInfoCard: { backgroundColor: '#FFF', padding: 20, borderRadius: 12, marginBottom: 25, borderWidth: 1, borderColor: '#EAEAEA', alignItems: 'center' },
  programTitle: { fontSize: 20, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 5 },
  programTarget: { fontSize: 14, color: '#666' },

  timelineSection: { marginBottom: 30 },
  timelineTitle: { fontSize: 16, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 15, textAlign: 'center' },
  timelineSubtitle: { fontSize: 12, color: '#888', fontWeight: 'normal' },
  dotsContainer: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: 8 },
  dot: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: '#DDD', backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' },
  dotActive: { borderColor: '#1a1a1a', borderWidth: 2, transform: [{ scale: 1.1 }] },
  dotText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },

  buttonsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  actionButton: { width: '48%', backgroundColor: '#FFF', paddingVertical: 20, borderRadius: 16, borderWidth: 2, alignItems: 'center', elevation: 2 },
  actionButtonDisabled: { opacity: 0.4 },
  actionButtonId: { fontSize: 32, fontWeight: '900', marginBottom: 4 },
  actionButtonLabel: { fontSize: 12, fontWeight: '600', color: '#666' },

  spacer: { flex: 1 },

  finishButton: { backgroundColor: '#ff2c2c', paddingVertical: 18, borderRadius: 12, alignItems: 'center' },
  finishButtonDisabled: { backgroundColor: '#DDD' },
  finishButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});