# Comentarios del código de la carpeta `Prueba`

Este documento explica los archivos de código de la carpeta `Prueba` sin modificar los archivos originales. La idea es que puedas estudiar qué hace cada parte sin llenar la app de comentarios dentro del código.

No se comentan `node_modules`, `.expo`, imágenes ni `package-lock.json` porque son archivos generados o recursos estáticos.

## `Prueba/package.json`

```jsonc
{
  // Nombre interno del proyecto.
  "name": "prueba",

  // Punto de entrada de Expo Router. Expo usa esto para cargar la carpeta app/.
  "main": "expo-router/entry",

  // Versión del proyecto.
  "version": "1.0.0",

  // Comandos disponibles para ejecutar tareas del proyecto.
  "scripts": {
    // Inicia Expo en modo desarrollo.
    "start": "expo start",

    // Después de instalar dependencias, ejecuta un script de arreglo para Metro.
    "postinstall": "node ./scripts/fix-expo-metro-runtime.js",

    // Script del template para reiniciar el proyecto.
    "reset-project": "node ./scripts/reset-project.js",

    // Inicia la app en Android.
    "android": "expo start --android",

    // Inicia la app en iOS.
    "ios": "expo start --ios",

    // Inicia la app en navegador web.
    "web": "expo start --web",

    // Revisa errores de lint del proyecto.
    "lint": "expo lint"
  },

  // Librerías que usa la app cuando se ejecuta.
  "dependencies": {
    // Iconos usados en botones, tabs y pantallas.
    "@expo/vector-icons": "^15.0.3",

    // Navegación inferior con tabs.
    "@react-navigation/bottom-tabs": "^7.4.0",

    // Componentes de React Navigation, como PlatformPressable.
    "@react-navigation/elements": "^2.6.3",

    // Base de navegación usada por Expo Router.
    "@react-navigation/native": "^7.1.8",

    // Framework principal Expo.
    "expo": "~54.0.34",

    // Módulos de Expo usados por la plantilla o la app.
    "expo-constants": "~18.0.13",
    "expo-font": "~14.0.11",
    "expo-haptics": "~15.0.8",
    "expo-image": "~3.0.11",
    "expo-linking": "~8.0.12",
    "expo-router": "~6.0.23",
    "expo-splash-screen": "~31.0.13",
    "expo-status-bar": "~3.0.9",
    "expo-symbols": "~1.0.8",
    "expo-system-ui": "~6.0.9",
    "expo-web-browser": "~15.0.11",

    // React y React Native.
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "react-native": "0.81.5",

    // Dependencias usadas por navegación, animaciones y web.
    "react-native-gesture-handler": "~2.28.0",
    "react-native-reanimated": "~4.1.1",
    "react-native-safe-area-context": "~5.6.0",
    "react-native-screens": "~4.16.0",
    "react-native-web": "~0.21.0",
    "react-native-worklets": "0.5.1"
  },

  // Dependencias usadas solo durante desarrollo.
  "devDependencies": {
    "eslint": "^9.25.0",
    "eslint-config-expo": "~10.0.0"
  },

  // Indica que este paquete no se publicará en npm.
  "private": true
}
```

## `Prueba/app.json`

```jsonc
{
  "expo": {
    // Nombre visible de la app.
    "name": "Prueba",

    // Identificador usado por Expo.
    "slug": "Prueba",

    // Versión de la app.
    "version": "1.0.0",

    // La app se usa en orientación vertical.
    "orientation": "portrait",

    // Icono principal.
    "icon": "./assets/images/icon.png",

    // Esquema para abrir enlaces internos de la app.
    "scheme": "prueba",

    // Permite que la app responda al modo claro/oscuro del sistema.
    "userInterfaceStyle": "automatic",

    // Activa la arquitectura nueva de React Native.
    "newArchEnabled": true,

    // Configuración especial para iPhone/iPad.
    "ios": {
      // Permite que la app también funcione en tablet.
      "supportsTablet": true
    },

    // Configuración especial para Android.
    "android": {
      // Iconos adaptativos de Android.
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/images/android-icon-foreground.png",
        "backgroundImage": "./assets/images/android-icon-background.png",
        "monochromeImage": "./assets/images/android-icon-monochrome.png"
      },

      // Hace que la app pueda dibujarse hasta los bordes de la pantalla.
      "edgeToEdgeEnabled": true,

      // Desactiva el gesto predictivo de volver.
      "predictiveBackGestureEnabled": false
    },

    // Configuración para web.
    "web": {
      // Genera salida estática para web.
      "output": "static",

      // Icono del navegador.
      "favicon": "./assets/images/favicon.png"
    },

    // Plugins de Expo usados por la app.
    "plugins": [
      // Habilita Expo Router.
      "expo-router",

      // Configura la pantalla de carga.
      [
        "expo-splash-screen",
        {
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 200,
          "resizeMode": "contain",
          "backgroundColor": "#ffffff",
          "dark": {
            "backgroundColor": "#000000"
          }
        }
      ]
    ],

    // Experimentos de Expo/React.
    "experiments": {
      "typedRoutes": true,
      "reactCompiler": true
    }
  }
}
```

## `Prueba/jsconfig.json`

```jsonc
{
  // Opciones para que el editor entienda los imports.
  "compilerOptions": {
    // Permite importar con @/ en lugar de rutas largas.
    "paths": {
      // @/* apunta a cualquier archivo dentro del proyecto.
      "@/*": [
        "./*"
      ]
    }
  },

  // Archivos que el editor debe analizar.
  "include": [
    // Incluye todos los archivos JavaScript/JSX del proyecto.
    "**/*.js",
    "**/*.jsx",

    // Incluye tipos generados por Expo.
    ".expo/types/**/*.ts",
    "expo-env.d.ts"
  ]
}
```

## `Prueba/eslint.config.js`

```js
// Importa la configuración base de ESLint recomendada por Expo.
const { defineConfig } = require('eslint/config');

// Exporta la configuración para que ESLint la pueda usar.
module.exports = defineConfig([
  {
    // Usa reglas estándar de Expo.
    extends: ['expo'],

    // Ignora archivos generados automáticamente.
    ignores: ['dist/*'],
  },
]);
```

## `Prueba/metro.config.js`

```js
// Importa la función que crea una configuración por defecto de Metro para Expo.
const { getDefaultConfig } = require('expo/metro-config');

// Obtiene la configuración base del proyecto.
const config = getDefaultConfig(__dirname);

// Se asegura de que Metro pueda resolver extensiones comunes.
config.resolver.sourceExts = [
  ...config.resolver.sourceExts,
  'js',
  'jsx',
];

// Exporta la configuración para que Expo/Metro la use.
module.exports = config;
```

## `Prueba/app/_layout.jsx`

```jsx
// Importa temas de React Navigation.
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';

// Stack permite navegación tipo pila entre pantallas.
import { Stack } from 'expo-router';

// Controla el estilo de la barra superior del sistema.
import { StatusBar } from 'expo-status-bar';

// Importa soporte para animaciones de React Native Reanimated.
import 'react-native-reanimated';

// Importa el proveedor y hook del tema personalizado de la app.
import { AppThemeProvider, useAppTheme } from '@/hooks/use-app-theme';

// Configuración de Expo Router para indicar la ruta principal.
export const unstable_settings = {
  // El grupo (tabs) es la navegación principal.
  anchor: '(tabs)',
};

// Componente raíz de la aplicación.
export default function RootLayout() {
  return (
    // Envuelve toda la app con el contexto de tema.
    <AppThemeProvider>
      {/* Renderiza la navegación principal. */}
      <RootNavigator />
    </AppThemeProvider>
  );
}

// Componente que define el stack principal.
function RootNavigator() {
  // Obtiene si el modo oscuro está activo.
  const { isDark } = useAppTheme();

  return (
    // Cambia el tema de navegación según modo claro u oscuro.
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      {/* Define pantallas de navegación stack. */}
      <Stack>
        {/* Grupo principal con tabs, sin encabezado automático. */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* Pantalla de detalle. */}
        <Stack.Screen name="detail" options={{ title: 'Detalle' }} />

        {/* Pantalla modal. */}
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>

      {/* Cambia iconos de la barra de estado según el tema. */}
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}
```

## `Prueba/app/(tabs)/_layout.jsx`

```jsx
// Importa navegación inferior de Expo Router.
import { Tabs } from 'expo-router';

// Importa React para poder usar JSX.
import React from 'react';

// Botón personalizado para tabs con vibración en iOS.
import { HapticTab } from '@/components/haptic-tab';

// Icono multiplataforma.
import { IconSymbol } from '@/components/ui/icon-symbol';

// Hook del tema personalizado.
import { useAppTheme } from '@/hooks/use-app-theme';

// Layout de las pantallas dentro del grupo (tabs).
export default function TabLayout() {
  // Obtiene la paleta de colores actual.
  const { colors } = useAppTheme();

  return (
    // Contenedor de tabs inferiores.
    <Tabs
      // Opciones comunes para todas las pestañas.
      screenOptions={{
        // Color del tab activo.
        tabBarActiveTintColor: colors.accent,

        // Color de tabs inactivos.
        tabBarInactiveTintColor: colors.muted,

        // Estilos visuales de la barra inferior.
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },

        // Oculta el header automático.
        headerShown: false,

        // Usa botón con comportamiento háptico.
        tabBarButton: HapticTab,
      }}>

      {/* Tab Home. */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />

      {/* Tab Perfil. */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.crop.circle" color={color} />,
        }}
      />

      {/* Tab Ajustes. */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Ajustes',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="gearshape.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
```

## `Prueba/app/(tabs)/index.jsx`

Este archivo es largo, así que se comenta por bloques en orden de aparición.

### Imports

```jsx
// Importa iconos Ionicons.
import { Ionicons } from '@expo/vector-icons';

// Link permite navegar entre rutas de Expo Router.
import { Link } from 'expo-router';

// Hooks de React para estado, memoización y referencias.
import { useMemo, useRef, useState } from 'react';

// Componentes de React Native usados en la pantalla.
import {
  ActivityIndicator, // Indicador de carga.
  Animated,          // API de animaciones.
  FlatList,          // Lista optimizada.
  Keyboard,          // Control del teclado.
  Modal,             // Ventanas flotantes.
  Pressable,         // Elemento presionable.
  ScrollView,        // Contenedor con scroll.
  StyleSheet,        // Creador de estilos.
  Text,              // Texto nativo.
  TextInput,         // Campo de entrada.
  useWindowDimensions, // Tamaño actual de pantalla.
  View,              // Contenedor visual.
} from 'react-native';

// Obtiene espacios seguros para notch, barra superior e inferior.
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Hook de tema de la app.
import { useAppTheme } from '@/hooks/use-app-theme';
```

### Datos iniciales

```jsx
// Opciones mostradas en el dropdown.
const dropdownOptions = ['React Native', 'Expo', 'React Navigation', 'TypeScript'];

// Crea 18 elementos de ejemplo para mostrar scroll/lista.
const listItems = Array.from({ length: 18 }, (_, index) => ({
  id: String(index + 1),
  title: `Elemento ${index + 1}`,
  description: 'Fila de ejemplo para evidenciar scroll vertical.',
}));
```

### Estados de la pantalla

```jsx
// Mensaje que cambia al presionar botones.
const [message, setMessage] = useState('Presiona un botón para cambiar este mensaje.');

// Controla si el modal informativo está abierto.
const [modalVisible, setModalVisible] = useState(false);

// Controla si el dropdown está abierto.
const [dropdownVisible, setDropdownVisible] = useState(false);

// Guarda la opción actual del dropdown.
const [selectedOption, setSelectedOption] = useState(dropdownOptions[0]);

// Primer número de la calculadora.
const [firstValue, setFirstValue] = useState('');

// Segundo número de la calculadora.
const [secondValue, setSecondValue] = useState('');

// Texto del resultado de la calculadora.
const [result, setResult] = useState('Resultado pendiente');

// Controla si se muestra el indicador de carga.
const [loading, setLoading] = useState(false);

// Controla si el drawer lateral está visible.
const [drawerVisible, setDrawerVisible] = useState(false);

// Controla si aparece el botón flotante de volver arriba.
const [showScrollTop, setShowScrollTop] = useState(false);
```

### Referencias, tema y dimensiones

```jsx
// Valor animado usado para mover el drawer.
const drawerProgress = useRef(new Animated.Value(0)).current;

// Referencia al ScrollView para poder subir al inicio.
const scrollRef = useRef(null);

// Obtiene colores del tema.
const { colors } = useAppTheme();

// Obtiene el ancho actual de la pantalla.
const { width } = useWindowDimensions();

// Obtiene safe areas del dispositivo.
const insets = useSafeAreaInsets();

// Define ancho del drawer: máximo 300 px o 82% de la pantalla.
const drawerWidth = Math.min(300, width * 0.82);

// Crea estilos memorizados; se recalculan si cambian colores o safe areas.
const styles = useMemo(
  () => createStyles(colors, insets.top, insets.bottom, drawerWidth),
  [colors, drawerWidth, insets.bottom, insets.top]
);
```

### Animación del drawer

```jsx
// Convierte el progreso 0-1 en posición horizontal.
const drawerTranslateX = useMemo(
  () =>
    drawerProgress.interpolate({
      inputRange: [0, 1],
      outputRange: [-drawerWidth, 0],
    }),
  [drawerProgress, drawerWidth]
);
```

Cuando vale `0`, el drawer está fuera de la pantalla. Cuando vale `1`, queda visible.

### Cálculo numérico

```jsx
// Convierte los textos de entrada a números.
const numericValues = useMemo(() => {
  const a = Number(firstValue.replace(',', '.'));
  const b = Number(secondValue.replace(',', '.'));
  return { a, b, valid: Number.isFinite(a) && Number.isFinite(b) };
}, [firstValue, secondValue]);
```

```jsx
// Ejecuta suma, resta, multiplicación o división.
const calculate = (operation) => {
  // Cierra el teclado.
  Keyboard.dismiss();

  // Valida campos vacíos o inválidos.
  if (!firstValue || !secondValue || !numericValues.valid) {
    setResult('Ingresa dos números válidos.');
    return;
  }

  // Evita división por cero.
  if (operation === 'divide' && numericValues.b === 0) {
    setResult('No se puede dividir entre cero.');
    return;
  }

  // Objeto con las operaciones disponibles.
  const operations = {
    sum: numericValues.a + numericValues.b,
    subtract: numericValues.a - numericValues.b,
    multiply: numericValues.a * numericValues.b,
    divide: numericValues.a / numericValues.b,
  };

  // Actualiza el resultado en pantalla.
  setResult(`Resultado: ${operations[operation]}`);
};
```

### Loading

```jsx
// Muestra el loader por 1.2 segundos.
const showLoading = () => {
  setLoading(true);
  setTimeout(() => setLoading(false), 1200);
};
```

### Abrir y cerrar drawer

```jsx
// Abre el drawer y anima su entrada.
const openDrawer = () => {
  setDrawerVisible(true);
  Animated.timing(drawerProgress, {
    duration: 220,
    toValue: 1,
    useNativeDriver: true,
  }).start();
};

// Cierra el drawer y lo oculta al terminar la animación.
const closeDrawer = () => {
  Animated.timing(drawerProgress, {
    duration: 180,
    toValue: 0,
    useNativeDriver: true,
  }).start(({ finished }) => {
    if (finished) {
      setDrawerVisible(false);
    }
  });
};
```

### Scroll

```jsx
// Sube la pantalla al inicio.
const scrollToTop = () => {
  scrollRef.current?.scrollTo({ y: 0, animated: true });
};

// Detecta si el usuario bajó lo suficiente para mostrar el botón flotante.
const handleScroll = ({ nativeEvent }) => {
  const shouldShow = nativeEvent.contentOffset.y > 160;
  setShowScrollTop((current) => (current === shouldShow ? current : shouldShow));
};
```

### Render principal

La pantalla renderiza:

- Un `ScrollView` con todo el contenido.
- Un encabezado con botón de menú.
- Tarjetas para botones, modal, dropdown, calculadora, loading y navegación.
- Un botón flotante para volver arriba.
- Un `Modal` informativo.
- Un `Modal` para dropdown.
- Un `Modal` para drawer lateral.

### Estilos importantes

```jsx
screen: {
  flex: 1,
  backgroundColor: colors.background,
  paddingTop: topInset,
}
```

Reserva espacio superior para que en iPhone no se tape con la hora, señal o batería.

```jsx
scrollTopButton: {
  bottom: bottomInset + 18,
  position: 'absolute',
  right: 18,
}
```

Ubica el botón flotante sin chocar con la barra inferior.

```jsx
drawer: {
  bottom: 0,
  left: 0,
  paddingBottom: bottomInset + 20,
  paddingTop: topInset + 20,
  position: 'absolute',
  top: 0,
  width: drawerWidth,
}
```

Hace que el drawer ocupe toda la altura disponible y respete las zonas seguras.

## `Prueba/app/(tabs)/explore.jsx`

En la versión actual del proyecto, esta pantalla ya no existe. El grupo de tabs se compone únicamente de `Home`, `Perfil` y `Ajustes`, y el archivo `app/(tabs)/explore.jsx` ha sido eliminado para mantener la app consistente con la estructura de rutas actual.

      <View style={styles.header}>
        <Text style={styles.eyebrow}>Evidencia de conocimiento</Text>
        <Text style={styles.title}>Conceptos implementados</Text>
      </View>

      {/* Lista visual de conceptos. */}
      <View style={styles.grid}>
        {concepts.map((concept) => (
          <View key={concept.title} style={styles.item}>
            <Ionicons name={concept.icon} size={26} color={colors.accent} />
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>{concept.title}</Text>
              <Text style={styles.itemDescription}>{concept.text}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

// Función que crea estilos usando la paleta actual.
const createStyles = (colors, topInset) =>
  StyleSheet.create({
    // Contenedor principal.
    screen: {
      backgroundColor: colors.background,
      flex: 1,
      gap: 18,
      padding: 20,
      paddingTop: topInset + 20,
    },
    // Contenedor del encabezado.
    header: {
      gap: 4,
    },
    // Texto pequeño superior.
    eyebrow: {
      color: colors.accent,
      fontSize: 13,
      fontWeight: '800',
      textTransform: 'uppercase',
    },
    // Título principal.
    title: {
      color: colors.strong,
      fontSize: 28,
      fontWeight: '900',
      lineHeight: 34,
    },
    // Contenedor de tarjetas.
    grid: {
      gap: 12,
    },
    // Tarjeta de concepto.
    item: {
      alignItems: 'flex-start',
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 12,
      padding: 14,
    },
    // Contenedor del texto de cada tarjeta.
    itemText: {
      flex: 1,
      gap: 4,
    },
    // Título de la tarjeta.
    itemTitle: {
      color: colors.strong,
      fontSize: 16,
      fontWeight: '900',
    },
    // Descripción de la tarjeta.
    itemDescription: {
      color: colors.muted,
      fontSize: 14,
      lineHeight: 20,
    },
  });
```

## `Prueba/app/(tabs)/profile.jsx`

```jsx
// Importa iconos.
import { Ionicons } from '@expo/vector-icons';

// Importa componentes base.
import { StyleSheet, Text, View } from 'react-native';

// Importa safe area.
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Importa tema global.
import { useAppTheme } from '@/hooks/use-app-theme';

// Pantalla Perfil.
export default function ProfileScreen() {
  // Obtiene colores del tema.
  const { colors } = useAppTheme();

  // Obtiene zona segura superior.
  const insets = useSafeAreaInsets();

  // Crea estilos.
  const styles = createStyles(colors, insets.top);

  return (
    <View style={styles.screen}>
      {/* Avatar visual con icono. */}
      <View style={styles.avatar}>
        <Ionicons name="person" size={48} color={colors.primaryButtonText} />
      </View>

      {/* Título de pantalla. */}
      <Text style={styles.title}>Perfil</Text>

      {/* Descripción. */}
      <Text style={styles.description}>
        Pantalla incluida para evidenciar navegación inferior y acceso desde el drawer.
      </Text>

      {/* Tarjeta con información del proyecto. */}
      <View style={styles.infoBox}>
        <Text style={styles.label}>Proyecto</Text>
        <Text style={styles.value}>Taller navegación móvil</Text>
      </View>

      {/* Tarjeta con tecnología usada. */}
      <View style={styles.infoBox}>
        <Text style={styles.label}>Tecnología</Text>
        <Text style={styles.value}>Expo + React Native</Text>
      </View>
    </View>
  );
}
```

Los estilos de este archivo centran el contenido, dan color al avatar y crean tarjetas reutilizables para la información.

## `Prueba/app/(tabs)/settings.jsx`

```jsx
// Importa iconos.
import { Ionicons } from '@expo/vector-icons';

// Importa useState para manejar estado local.
import { useState } from 'react';

// Importa componentes base y Switch.
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

// Importa safe area.
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Importa tema global.
import { useAppTheme } from '@/hooks/use-app-theme';

// Pantalla de configuración.
export default function SettingsScreen() {
  // Estado local para notificaciones.
  const [notifications, setNotifications] = useState(true);

  // Obtiene colores, estado de modo oscuro y función para cambiarlo.
  const { colors, isDark, setDarkMode } = useAppTheme();

  // Obtiene safe area superior.
  const insets = useSafeAreaInsets();

  // Crea estilos.
  const styles = createStyles(colors, insets.top);

  // Colores personalizados para que el Switch se vea bien en iOS/Android.
  const switchColors = {
    ios_backgroundColor: colors.border,
    thumbColor: colors.card,
    trackColor: {
      false: colors.border,
      true: colors.accent,
    },
  };

  return (
    <View style={styles.screen}>
      {/* Título principal. */}
      <Text style={styles.title}>Configuración</Text>

      {/* Descripción de la pantalla. */}
      <Text style={styles.description}>
        Controles simples para mostrar estados interactivos dentro de una pantalla navegable.
      </Text>

      {/* Fila de notificaciones. */}
      <View style={styles.option}>
        <View style={styles.optionLabel}>
          <Ionicons name="notifications-outline" size={24} color={colors.accent} />
          <Text style={styles.optionText}>Notificaciones</Text>
        </View>
        <View style={styles.switchSlot}>
          <Switch {...switchColors} value={notifications} onValueChange={setNotifications} />
        </View>
      </View>

      {/* Fila de modo oscuro. */}
      <View style={styles.option}>
        <View style={styles.optionLabel}>
          <Ionicons name="moon-outline" size={24} color={colors.accent} />
          <Text style={styles.optionText}>Modo oscuro</Text>
        </View>
        <View style={styles.switchSlot}>
          <Switch {...switchColors} value={isDark} onValueChange={setDarkMode} />
        </View>
      </View>

      {/* Botón visual de guardar ajustes. */}
      <Pressable style={styles.action}>
        <Ionicons name="save-outline" size={20} color="#FFFFFF" />
        <Text style={styles.actionText}>Guardar ajustes</Text>
      </Pressable>
    </View>
  );
}
```

La parte más importante es `setDarkMode`, porque modifica el contexto global del tema y hace que la app cambie entre claro y oscuro.

## `Prueba/app/detail.jsx`

```jsx
// Importa iconos.
import { Ionicons } from '@expo/vector-icons';

// Importa Link para navegar.
import { Link } from 'expo-router';

// Importa componentes visuales.
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Importa tema.
import { useAppTheme } from '@/hooks/use-app-theme';

// Pantalla de detalle.
export default function DetailScreen() {
  // Obtiene colores.
  const { colors } = useAppTheme();

  // Crea estilos.
  const styles = createStyles(colors);

  return (
    <View style={styles.screen}>
      {/* Caja con icono. */}
      <View style={styles.iconBox}>
        <Ionicons name="document-text-outline" size={44} color={colors.accent} />
      </View>

      {/* Título. */}
      <Text style={styles.title}>Detalle</Text>

      {/* Explicación. */}
      <Text style={styles.description}>
        Esta pantalla demuestra Stack Navigation. Se abre desde Home o desde el drawer y permite
        regresar a la vista principal.
      </Text>

      {/* Resumen de evidencias. */}
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Evidencias cubiertas</Text>
        <Text style={styles.summaryText}>Botones, modal, dropdown, calculadora, scroll loading y navegación.</Text>
      </View>

      {/* Link para volver a Home. */}
      <Link href="/" dismissTo asChild>
        <Pressable style={styles.button}>
          <Ionicons name="arrow-back" size={20} color={colors.primaryButtonText} />
          <Text style={styles.buttonText}>Volver al Home</Text>
        </Pressable>
      </Link>
    </View>
  );
}
```

Esta pantalla demuestra navegación tipo stack: se abre encima de la pantalla principal y permite regresar.

## `Prueba/app/modal.jsx`

```jsx
// Importa Link para navegación.
import { Link } from 'expo-router';

// Importa estilos y componentes base.
import { StyleSheet, Text, View } from 'react-native';

// Pantalla modal simple del template.
export default function ModalScreen() {
  return (
    <View style={styles.container}>
      {/* Título del modal. */}
      <Text style={styles.title}>This is a modal</Text>

      {/* Línea separadora. */}
      <View style={styles.separator} />

      {/* Enlace para volver atrás. */}
      <Link href="/" style={styles.link}>
        <Text style={styles.linkText}>Go to home screen</Text>
      </Link>
    </View>
  );
}
```

Este archivo pertenece a la plantilla de Expo. En este proyecto, el modal principal del taller se implementa dentro de `index.jsx`.

## `Prueba/hooks/use-app-theme.jsx`

```jsx
// Importa utilidades de React para contexto, consumo, memoización y estado.
import { createContext, useContext, useMemo, useState } from 'react';

// Define paletas de colores para modo claro y oscuro.
const palettes = {
  // Colores modo claro.
  light: {
    accent: '#0A7EA4',
    accentSoft: '#EAF4F7',
    background: '#F4F7F8',
    border: '#DDE7EB',
    card: '#FFFFFF',
    field: '#F7FAFB',
    muted: '#5E6B73',
    primaryButtonText: '#FFFFFF',
    secondaryButtonText: '#0A5E79',
    strong: '#17202A',
    text: '#43515A',
  },

  // Colores modo oscuro.
  dark: {
    accent: '#54C7EC',
    accentSoft: '#123241',
    background: '#101418',
    border: '#2D3A43',
    card: '#182128',
    field: '#111A20',
    muted: '#B5C1C8',
    primaryButtonText: '#071217',
    secondaryButtonText: '#CDEFFA',
    strong: '#F3F8FA',
    text: '#D8E2E7',
  },
};

// Crea el contexto del tema.
const AppThemeContext = createContext(null);

// Proveedor global de tema.
export function AppThemeProvider({ children }) {
  // Estado actual del modo.
  const [mode, setMode] = useState('light');

  // Valor compartido con todas las pantallas.
  const value = useMemo(
    () => ({
      colors: palettes[mode],
      isDark: mode === 'dark',
      setDarkMode: (enabled) => setMode(enabled ? 'dark' : 'light'),
    }),
    [mode]
  );

  // Entrega el contexto a los hijos.
  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

// Hook para usar el tema en cualquier componente.
export function useAppTheme() {
  // Lee el contexto.
  const value = useContext(AppThemeContext);

  // Si se usa fuera del proveedor, lanza error.
  if (!value) {
    throw new Error('useAppTheme must be used inside AppThemeProvider');
  }

  // Devuelve colores y funciones del tema.
  return value;
}
```

## `Prueba/hooks/use-color-scheme.js`

```js
// Reexporta el hook nativo de React Native.
export { useColorScheme } from 'react-native';
```

Este hook lee si el sistema está en modo claro u oscuro.

## `Prueba/hooks/use-color-scheme.web.js`

```js
// Importa hooks de React.
import { useEffect, useState } from 'react';

// Importa el hook nativo de tema del sistema.
import { useColorScheme as useRNColorScheme } from 'react-native';

// Hook especial para web.
export function useColorScheme() {
  // Indica si el componente ya cargó en cliente.
  const [hasHydrated, setHasHydrated] = useState(false);

  // Cuando el componente monta, marca hidratación completa.
  useEffect(() => {
    setHasHydrated(true);
  }, []);

  // Obtiene tema real del sistema.
  const colorScheme = useRNColorScheme();

  // En cliente devuelve el tema real.
  if (hasHydrated) {
    return colorScheme;
  }

  // Antes de hidratar, devuelve light para evitar diferencias en web.
  return 'light';
}
```

## `Prueba/hooks/use-theme-color.js`

```js
// Importa colores base.
import { Colors } from '@/constants/theme';

// Importa hook de tema del sistema.
import { useColorScheme } from '@/hooks/use-color-scheme';

// Hook que devuelve un color según el tema activo.
export function useThemeColor(props, colorName) {
  // Obtiene tema actual; si no existe, usa light.
  const theme = useColorScheme() ?? 'light';

  // Busca si se pasó un color manual por props.
  const colorFromProps = props[theme];

  // Si hay color manual, lo usa.
  if (colorFromProps) {
    return colorFromProps;
  } else {
    // Si no, usa el color del tema global.
    return Colors[theme][colorName];
  }
}
```

## `Prueba/constants/theme.js`

```js
// Importa Platform para definir valores según plataforma.
import { Platform } from 'react-native';

// Color principal para modo claro.
const tintColorLight = '#0a7ea4';

// Color principal para modo oscuro.
const tintColorDark = '#fff';

// Paletas base del template de Expo.
export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

// Fuentes según plataforma.
export const Fonts = Platform.select({
  // Fuentes para iOS.
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },

  // Fuentes por defecto para Android.
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },

  // Fuentes para web.
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
```

## `Prueba/components/haptic-tab.jsx`

```jsx
// Botón compatible con navegación.
import { PlatformPressable } from '@react-navigation/elements';

// API de vibración háptica de Expo.
import * as Haptics from 'expo-haptics';

// Botón usado por las tabs.
export function HapticTab(props) {
  return (
    <PlatformPressable
      // Pasa todas las props originales.
      {...props}

      // Intercepta el evento de presionar.
      onPressIn={(ev) => {
        // Solo en iOS activa vibración suave.
        if (process.env.EXPO_OS === 'ios') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }

        // Ejecuta también el onPressIn original si existe.
        props.onPressIn?.(ev);
      }}
    />
  );
}
```

## `Prueba/components/ui/icon-symbol.jsx`

```jsx
// Fallback para Android y web usando MaterialIcons.
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

// Relaciona nombres estilo SF Symbols con nombres Material Icons.
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'person.crop.circle': 'person',
  'gearshape.fill': 'settings',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
};

// Componente de icono multiplataforma.
export function IconSymbol({
  // Nombre lógico del icono.
  name,

  // Tamaño por defecto.
  size = 24,

  // Color recibido desde tabs o estilos.
  color,

  // Estilo adicional.
  style,
}) {
  // Renderiza MaterialIcons usando el mapeo.
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
```

## `Prueba/components/ui/icon-symbol.ios.jsx`

```jsx
// Importa símbolos nativos de iOS.
import { SymbolView } from 'expo-symbols';

// Componente usado automáticamente en iOS por la extensión .ios.jsx.
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
  weight = 'regular',
}) {
  return (
    <SymbolView
      // Grosor del símbolo.
      weight={weight}

      // Color del símbolo.
      tintColor={color}

      // Ajuste del tamaño.
      resizeMode="scaleAspectFit"

      // Nombre SF Symbol.
      name={name}

      // Tamaño y estilos externos.
      style={[
        {
          width: size,
          height: size,
        },
        style,
      ]}
    />
  );
}
```

## `Prueba/components/themed-text.jsx`

```jsx
// Importa estilos y Text.
import { StyleSheet, Text } from 'react-native';

// Hook que obtiene color según tema.
import { useThemeColor } from '@/hooks/use-theme-color';

// Texto reutilizable con soporte de tema.
export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}) {
  // Decide color según tema o props.
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        style,
      ]}
      {...rest}
    />
  );
}
```

## `Prueba/components/themed-view.jsx`

```jsx
// Importa View de React Native.
import { View } from 'react-native';

// Hook de colores por tema.
import { useThemeColor } from '@/hooks/use-theme-color';

// View reutilizable que cambia fondo según el tema.
export function ThemedView({ style, lightColor, darkColor, ...otherProps }) {
  // Calcula fondo.
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');

  // Renderiza View con fondo temático y estilos externos.
  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
```

## `Prueba/components/external-link.jsx`

```jsx
// Importa Link de Expo Router.
import { Link } from 'expo-router';

// Importa navegador web de Expo.
import * as WebBrowser from 'expo-web-browser';

// Link externo personalizado.
export function ExternalLink({ href, ...rest }) {
  return (
    <Link
      // Indica destino del enlace.
      href={href}

      // Abre en nueva pestaña en web.
      target="_blank"

      // Intercepta el click/toque.
      onPress={async (event) => {
        // En plataformas nativas abre el navegador del sistema.
        if (process.env.EXPO_OS !== 'web') {
          event.preventDefault();
          await WebBrowser.openBrowserAsync(href);
        }
      }}

      // Pasa demás props.
      {...rest}
    />
  );
}
```

## `Prueba/components/hello-wave.jsx`

```jsx
// Importa Text animado.
import { Text } from 'react-native';

// Componente simple de saludo.
export function HelloWave() {
  // Devuelve un emoji de saludo.
  return <Text>👋</Text>;
}
```

Este archivo viene del template de Expo y no es fundamental para el taller actual.

## `Prueba/components/ui/collapsible.jsx`

Este componente pertenece al template de Expo. Su objetivo es mostrar contenido que se puede abrir y cerrar.

Conceptos principales:

- Usa `useState` para saber si está abierto.
- Usa `Pressable` para detectar el toque.
- Cambia el icono según el estado.
- Renderiza `children` solo cuando está abierto.

## `Prueba/components/parallax-scroll-view.jsx`

Este componente también viene del template. Sirve para crear una pantalla con scroll y un encabezado con efecto parallax.

Conceptos principales:

- Usa `Animated.ScrollView`.
- Calcula transformaciones al hacer scroll.
- Mueve el header para crear profundidad visual.
- Usa safe areas para que el contenido no choque con la parte superior.

## `Prueba/scripts/fix-expo-metro-runtime.js`

Este script se ejecuta después de `npm install`. Su función es ajustar un detalle de compatibilidad de Expo/Metro en el entorno local del proyecto.

No forma parte de la interfaz del taller, pero ayuda a que el servidor de desarrollo funcione correctamente.

## `Prueba/scripts/reset-project.js`

Script del template de Expo. Sirve para mover el ejemplo inicial y dejar una carpeta `app/` limpia. No se usa normalmente después de haber desarrollado la práctica.

## Resumen final

Los archivos más importantes para explicar en una sustentación son:

- `app/_layout.jsx`: navegación stack principal y tema global.
- `app/(tabs)/_layout.jsx`: navegación inferior.
- `app/(tabs)/index.jsx`: componentes principales del taller.
- `app/(tabs)/settings.jsx`: switches y modo oscuro.
- `hooks/use-app-theme.jsx`: contexto del tema.
- `components/ui/icon-symbol.jsx` y `icon-symbol.ios.jsx`: diferencia entre Android/web e iPhone.
- `components/haptic-tab.jsx`: comportamiento específico de iPhone.
- `app.json`: configuración Android, iOS y web.

