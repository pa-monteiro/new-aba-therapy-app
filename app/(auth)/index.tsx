import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/auth-context';
import { toast } from '@backpackapp-io/react-native-toast';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';


export default function AuthScreen() {  
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);
  const [activeInput, setActiveInput] = useState<"email" | "password" | null>(null);
  const [loading, setLoading] = useState(false);
  

  const handleLogin = async () => {
    if (!email.trim()) {
      Alert.alert('Erro', 'Por favor, digite um email');
      return;
    }

    if (!password.trim()) {
      Alert.alert('Erro', 'Por favor, digite uma senha');
      return;
    }

    setLoading(true);
    try {
      const { success, user } = await login(email, password);      
      if (success && user) {
        if (user.role === 'therapist') {
          router.replace('/(therapist)/home');
        } else {
          router.replace('/(supervisor)/home');
        }
      } else {
        toast('Email ou senha incorretos. Tente novamente.');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast('Ocorreu um erro ao tentar entrar. Tente novamente mais tarde.')
    } finally {
      setLoading(false);
      setPassword("");
    }
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.content}
      >
        {/* Header/Logo */}
        <ThemedView style={styles.header}>
          <View style={styles.iconWrapper}>
            <Feather name="activity" size={32} color="#fff" />
          </View>
          <ThemedText type="title" style={styles.appName}>
            ABA Hub
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Gestão terapêutica especializada
          </ThemedText>
        </ThemedView>

        {/* Formulário */}
        <ThemedView style={styles.formContainer}>
          {/* Campo E-mail */}
          <ThemedView style={styles.inputGroup}>
            <ThemedText style={styles.label}>E-mail</ThemedText>
            <TextInput
              style={[
                styles.input,
                activeInput === "email" && styles.inputActive,
              ]}
              onFocus={() => setActiveInput("email")}
              onBlur={() => setActiveInput(null)}
              onChangeText={setEmail}
              value={email}
              placeholder="exemplo@email.com"
              placeholderTextColor="#9ba1a6"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </ThemedView>

          {/* Campo Senha */}
          <ThemedView style={styles.inputGroup}>
            <ThemedText style={styles.label}>Senha</ThemedText>
            <ThemedView style={styles.passwordWrapper}>
              <TextInput
                style={[
                  styles.input,
                  styles.passwordInput,
                  activeInput === "password" && styles.inputActive,
                ]}
                onFocus={() => setActiveInput("password")}
                onBlur={() => setActiveInput(null)}
                onChangeText={setPassword}
                value={password}
                placeholder="Sua senha"
                placeholderTextColor="#9ba1a6"
                secureTextEntry={secureText}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setSecureText(!secureText)}
              >
                <Feather
                  name={secureText ? "eye-off" : "eye"}
                  size={20}
                  color="#9ba1a6"
                />
              </TouchableOpacity>
            </ThemedView>
          </ThemedView>

          {/* Botão de Entrar */}
          <TouchableOpacity 
            style={[styles.loginButton, loading && styles.loginButtonDisabled]} 
            activeOpacity={0.8} 
            onPress={handleLogin}
            disabled={loading}
          >
            <ThemedText style={styles.loginButtonText}>
              {loading ? 'Entrando...' : 'Entrar'}
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.forgotPass}>
            <ThemedText style={styles.forgotPassText}>
              Esqueceu sua senha?
            </ThemedText>
          </TouchableOpacity>

        </ThemedView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  iconWrapper: {
    backgroundColor: "#ff2c2c",
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    // Sombra leve para o ícone
    shadowColor: "#ff2c2c",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  appName: {
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 4,
  },
  formContainer: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 4,
  },
  input: {
    height: 55,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#e1e1e1",
    backgroundColor: "rgba(150, 150, 150, 0.05)",
    color: "inherit", // Segue o tema
  },
  inputActive: {
    borderColor: "#ff2c2c",
    borderWidth: 1.5,
  },
  passwordWrapper: {
    position: "relative",
  },
  passwordInput: {
    width: "100%",
  },
  eyeIcon: {
    position: "absolute",
    right: 16,
    top: 17,
  },
  loginButton: {
    backgroundColor: "#ff2c2c",
    height: 55,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#ff2c2c",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  forgotPass: {
    alignItems: "center",
    marginTop: 8,
  },
  forgotPassText: {
    fontSize: 14,
    color: "#ff2c2c",
    fontWeight: "500",
  },
  testEmailsContainer: {
    backgroundColor: "rgba(255, 44, 44, 0.08)",
    borderRadius: 12,
    padding: 12,
    marginTop: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#ff2c2c",
  },
  testEmailsTitle: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
    color: "#ff2c2c",
  },
  testEmail: {
    fontSize: 12,
    marginBottom: 4,
    color: "#666",
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
});
