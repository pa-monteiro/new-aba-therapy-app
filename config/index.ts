// Configurações da aplicação

const ENV = process.env.NODE_ENV || "development";

export const config = {
  // URL da API baseado no ambiente
  API_URL:
    ENV === "production"
      ? "https://api.seu-dominio.com" // URL da API em produção
      : "http://localhost:3000", // URL da API em desenvolvimento (MSW intercepta isso)

  // Timeout das requisições (ms)
  REQUEST_TIMEOUT: 10000,

  // Delay simulado para melhor UX
  NETWORK_DELAY: 500,

  // Feature flags
  FEATURES: {
    MSW_ENABLED: true, // Habilitar Mock Service Worker
    OFFLINE_SUPPORT: true, // Suporte a offline com AsyncStorage
  },
};
