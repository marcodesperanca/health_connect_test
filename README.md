# Health Connect Expo

Uma aplicação React Native com Expo para integração com o **Health Connect** do Android, permitindo ler dados de saúde como passos, frequência cardíaca, sono, peso e muito mais.

![Platform](https://img.shields.io/badge/platform-Android-green)
![Expo SDK](https://img.shields.io/badge/Expo%20SDK-52-blue)
![React Native](https://img.shields.io/badge/React%20Native-0.76-61dafb)

## 📱 Funcionalidades

- ✅ Integração completa com Health Connect do Android
- ✅ Leitura de múltiplos tipos de dados de saúde:
  - **Atividade**: Passos, Distância, Calorias, Andares
  - **Sinais Vitais**: Frequência Cardíaca, FC em Repouso, SpO2, Pressão Arterial
  - **Corpo**: Peso, Altura, IMC, Gordura Corporal
  - **Sono**: Duração, Fases do Sono
  - **Nutrição**: Hidratação, Calorias Consumidas
  - **Exercício**: Sessões de Treino
- ✅ Interface moderna e responsiva com tema escuro
- ✅ Pull-to-refresh para atualizar dados
- ✅ Config Plugin customizado para Expo
- ✅ Suporte a EAS Build

## 📋 Pré-requisitos

- **Node.js** 18.x ou superior
- **npm** ou **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- **EAS CLI**: `npm install -g eas-cli`
- **Android Studio** (para desenvolvimento local)
- Dispositivo Android com **Android 9+** (API 28+)
- **Health Connect** instalado no dispositivo

## 🚀 Instalação

### 1. Clonar o Repositório

```bash
git clone <repository-url>
cd health_connect_test
```

### 2. Instalar Dependências

```bash
npm install
```

### 3. Configurar o Projeto

#### Configurar o Expo

Se ainda não tens uma conta Expo:

```bash
npx expo login
# ou criar conta em https://expo.dev/signup
```

#### Configurar EAS Build

```bash
# Inicializar EAS no projeto
eas init

# Configurar builds
eas build:configure
```

### 4. Pré-compilar o Projeto (Prebuild)

Como usamos módulos nativos, é necessário gerar o código nativo:

```bash
# Gerar pasta android/
npx expo prebuild --platform android

# Ou limpar e regenerar
npx expo prebuild --platform android --clean
```

## 📱 Executar a App

### Desenvolvimento Local

Para correr a app num dispositivo físico ou emulador:

```bash
# Opção 1: Build de desenvolvimento local
npx expo run:android

# Opção 2: Iniciar servidor de desenvolvimento
npx expo start

# Depois, pressionar 'a' para abrir no Android
```

### Build com EAS

#### Build de Desenvolvimento (APK)

```bash
# Build APK de desenvolvimento
eas build --profile development --platform android
```

#### Build de Preview (APK Release)

```bash
# Build APK para testers
eas build --profile preview --platform android
```

#### Build de Produção (AAB)

```bash
# Build para Google Play Store
eas build --profile production --platform android
```

## ⚙️ Configuração Detalhada

### Permissões Health Connect

O projeto já vem configurado com todas as permissões necessárias. As permissões são geridas através do Config Plugin em `plugins/withHealthConnect.js`.

#### Permissões Incluídas:

| Categoria | Permissões |
|-----------|------------|
| Atividade | Steps, Distance, ActiveCaloriesBurned, FloorsClimbed, Exercise |
| Sinais Vitais | HeartRate, RestingHeartRate, BloodPressure, OxygenSaturation |
| Corpo | Weight, Height, BodyFat, BasalMetabolicRate |
| Sono | SleepSession |
| Nutrição | Nutrition, Hydration |

### Personalizar Permissões

Para adicionar ou remover permissões, edita o ficheiro `src/constants/permissions.ts`:

```typescript
export const READ_PERMISSIONS: HealthPermission[] = [
  { accessType: 'read', recordType: 'Steps' },
  { accessType: 'read', recordType: 'HeartRate' },
  // Adicionar mais permissões conforme necessário
];
```

### Modificar o Config Plugin

Se precisares de ajustar as configurações do Android Manifest, edita `plugins/withHealthConnect.js`.

## 📁 Estrutura do Projeto

```
health_connect_test/
├── app/                          # Expo Router - Páginas
│   ├── _layout.tsx               # Layout raiz
│   ├── index.tsx                 # Ecrã principal (Dashboard)
│   └── settings.tsx              # Ecrã de definições
├── src/
│   ├── components/               # Componentes React
│   │   ├── Header.tsx            # Cabeçalho da app
│   │   ├── HealthSummary.tsx     # Resumo de saúde
│   │   ├── LoadingState.tsx      # Estado de carregamento
│   │   ├── MetricCard.tsx        # Card de métrica
│   │   └── PermissionRequest.tsx # Pedido de permissões
│   ├── constants/                # Constantes
│   │   ├── permissions.ts        # Permissões Health Connect
│   │   └── theme.ts              # Tema visual
│   ├── hooks/                    # Hooks customizados
│   │   └── useHealthConnect.ts   # Hook principal Health Connect
│   ├── services/                 # Serviços
│   │   └── healthConnectService.ts # API Health Connect
│   ├── types/                    # TypeScript Types
│   │   └── healthConnect.ts      # Tipos de dados
│   └── utils/                    # Utilitários
│       └── formatters.ts         # Formatação de dados
├── plugins/                      # Expo Config Plugins
│   ├── withHealthConnect.js      # Plugin Health Connect
│   └── PermissionsRationaleActivity.java
├── assets/                       # Assets (imagens, ícones)
├── app.json                      # Configuração Expo
├── eas.json                      # Configuração EAS Build
├── package.json                  # Dependências
└── tsconfig.json                 # Configuração TypeScript
```

## 🎨 API do Hook useHealthConnect

```typescript
const {
  // Estado
  isAvailable,          // Health Connect disponível no dispositivo
  isInitialized,        // SDK inicializado
  permissionsGranted,   // Permissões concedidas
  isLoading,            // A carregar
  error,                // Mensagem de erro

  // Ações
  initialize,           // Inicializar Health Connect
  requestPermissions,   // Pedir permissões ao utilizador
  checkPermissions,     // Verificar permissões atuais
  openHealthConnectSettings, // Abrir definições HC
  refreshData,          // Atualizar todos os dados

  // Dados
  todayData,            // Dados de hoje
  weekData,             // Dados da última semana
  summary,              // Resumo agregado

  // Métodos de Fetch
  fetchTodayData,       // Buscar dados de hoje
  fetchWeekData,        // Buscar dados da semana
  fetchDataForDateRange, // Buscar por intervalo de datas
} = useHealthConnect();
```

## 📊 Exemplo de Uso

```typescript
import { useHealthConnect } from '@/hooks/useHealthConnect';

function MyComponent() {
  const { summary, isLoading, refreshData } = useHealthConnect();

  if (isLoading) return <LoadingState />;

  return (
    <View>
      <Text>Passos hoje: {summary?.steps}</Text>
      <Text>Calorias: {summary?.activeCalories}</Text>
      <Button title="Atualizar" onPress={refreshData} />
    </View>
  );
}
```

## 🔧 Troubleshooting

### Health Connect não disponível

1. Verifica se o Health Connect está instalado:
   - [Google Play Store - Health Connect](https://play.google.com/store/apps/details?id=com.google.android.apps.healthdata)

2. Verifica a versão Android:
   - Android 9+ (API 28+) para Health Connect via Play Store
   - Android 14+ tem Health Connect integrado no sistema

### Permissões negadas

1. Vai às Definições do Android
2. Apps → Health Connect → Permissões de apps
3. Encontra a app e concede as permissões necessárias

### Build falha

```bash
# Limpar e reconstruir
rm -rf android/
rm -rf node_modules/
npm install
npx expo prebuild --platform android --clean
```

### Erro de SDK Version

Certifica-te de que o `app.json` tem as versões corretas:

```json
{
  "expo": {
    "android": {
      "minSdkVersion": 26,
      "targetSdkVersion": 35
    }
  }
}
```

## 📱 Testar no Dispositivo

### Via USB

1. Ativa o modo de programador no Android
2. Ativa a depuração USB
3. Conecta o dispositivo via USB
4. Executa: `npx expo run:android`

### Via EAS Build

1. Faz build: `eas build --profile development --platform android`
2. Instala o APK no dispositivo
3. Abre a app

## 🤝 Contribuições

Contribuições são bem-vindas! Por favor:

1. Faz fork do repositório
2. Cria uma branch para a tua feature
3. Faz commit das alterações
4. Abre um Pull Request

## 📄 Licença

Este projeto está licenciado sob a licença MIT.

## 🔗 Links Úteis

- [Health Connect Documentation](https://developer.android.com/health-and-fitness/guides/health-connect)
- [react-native-health-connect](https://github.com/matinzd/react-native-health-connect)
- [Expo Documentation](https://docs.expo.dev/)
- [EAS Build](https://docs.expo.dev/build/introduction/)

---

Desenvolvido com ❤️ usando React Native, Expo e Health Connect


