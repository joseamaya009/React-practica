# Documentación del taller de navegación móvil

Este documento explica la estructura del proyecto y las partes principales del código de la aplicación desarrollada en Expo + React Native. La explicación se organiza tomando como referencia el anexo `Anexos/Taller navegación movil.pdf`, cuyo objetivo se refleja en la app mediante componentes móviles, navegación inferior, navegación tipo stack, drawer lateral, modal, dropdown, calculadora, scroll/loading y ajustes de tema.

## 1. Estructura general del repositorio

```text
React-practica/
├── Anexos/
│   └── Taller navegación movil.pdf
├── Prueba/
│   ├── app/
│   │   ├── (tabs)/
│   │   │   ├── _layout.jsx
│   │   │   ├── index.jsx
│   │   │   ├── profile.jsx
│   │   │   └── settings.jsx
│   │   ├── _layout.jsx
│   │   ├── detail.jsx
│   │   └── modal.jsx
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── haptic-tab.jsx
│   │   ├── themed-text.jsx
│   │   ├── themed-view.jsx
│   │   └── ui/
│   │       ├── icon-symbol.jsx
│   │       └── icon-symbol.ios.jsx
│   ├── constants/
│   │   └── theme.js
│   ├── hooks/
│   │   ├── use-app-theme.jsx
│   │   ├── use-color-scheme.js
│   │   ├── use-color-scheme.web.js
│   │   └── use-theme-color.js
│   ├── scripts/
│   ├── app.json
│   ├── package.json
│   └── metro.config.js
├── README.md
└── DOCUMENTACION_TALLER.md
```

## 2. Carpeta `Anexos`

La carpeta `Anexos` contiene el PDF del taller. Ese archivo funciona como guía de los requisitos de la práctica. En la aplicación se evidencian los temas principales de navegación y componentes móviles:

- Botones con eventos `onPress`.
- Modal o diálogo.
- Dropdown de selección.
- Calculadora básica con entradas numéricas.
- Scroll vertical y lista.
- Indicador de carga.
- Navegación inferior con tabs.
- Navegación stack para abrir una pantalla de detalle.
- Drawer lateral.
- Adaptación visual para Android, iPhone y web.

## 3. Carpeta `Prueba`

`Prueba` es la aplicación Expo. Aquí está todo el código funcional del proyecto.

### 3.1 `package.json`

Define el nombre de la app, los scripts y las dependencias. Los scripts más importantes son:

```json
"start": "expo start",
"android": "expo start --android",
"ios": "expo start --ios",
"web": "expo start --web",
"lint": "expo lint"
```

Esto permite ejecutar la misma aplicación en Android, iOS y web usando Expo.

### 3.2 `app.json`

Configura información global de Expo:

- `name` y `slug`: identifican la aplicación.
- `orientation: "portrait"`: fija la orientación vertical.
- `ios.supportsTablet`: permite soporte para iPad.
- `android.adaptiveIcon`: define iconos adaptativos para Android.
- `android.edgeToEdgeEnabled`: activa el modo edge-to-edge en Android, por eso se debe cuidar el uso de `SafeArea`.
- `web.output: "static"`: permite generar versión web estática.
- `plugins`: incluye `expo-router` y `expo-splash-screen`.

## 4. Navegación con Expo Router

La app usa Expo Router, que organiza las rutas según archivos dentro de `app/`.

### 4.1 `app/_layout.jsx`

Este archivo es el layout raíz. Envuelve toda la app con el proveedor de tema y configura un `Stack`.

Partes clave:

```jsx
<AppThemeProvider>
  <RootNavigator />
</AppThemeProvider>
```

`AppThemeProvider` permite compartir los colores y el modo oscuro en toda la app.

```jsx
<Stack>
  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
  <Stack.Screen name="detail" options={{ title: 'Detalle' }} />
  <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
</Stack>
```

Aquí se declara:

- `(tabs)`: grupo principal con navegación inferior.
- `detail`: pantalla de detalle usando navegación stack.
- `modal`: pantalla presentada como modal.

También se usa:

```jsx
<StatusBar style={isDark ? 'light' : 'dark'} />
```

Esto cambia el color de los iconos de la barra superior según el tema.

### 4.2 `app/(tabs)/_layout.jsx`

Este archivo configura la barra inferior de navegación.

```jsx
<Tabs
  screenOptions={{
    tabBarActiveTintColor: colors.accent,
    tabBarInactiveTintColor: colors.muted,
    tabBarStyle: {
      backgroundColor: colors.card,
      borderTopColor: colors.border,
    },
    headerShown: false,
    tabBarButton: HapticTab,
  }}>
```

Puntos importantes:

- `tabBarActiveTintColor`: color del tab activo.
- `tabBarInactiveTintColor`: color de tabs inactivos.
- `tabBarStyle`: fondo y borde de la barra inferior.
- `headerShown: false`: oculta el header automático.
- `tabBarButton: HapticTab`: usa un botón personalizado con vibración en iPhone.

Las rutas configuradas son:

- `index`: Home.
- `profile`: Perfil.
- `settings`: Ajustes.

## 5. Pantalla Home: `app/(tabs)/index.jsx`

Esta es la pantalla principal y contiene la mayor parte de los componentes pedidos por el taller.

### 5.1 Estados principales

La pantalla usa `useState` para controlar la interacción:

```jsx
const [message, setMessage] = useState('...');
const [modalVisible, setModalVisible] = useState(false);
const [dropdownVisible, setDropdownVisible] = useState(false);
const [selectedOption, setSelectedOption] = useState(dropdownOptions[0]);
const [firstValue, setFirstValue] = useState('');
const [secondValue, setSecondValue] = useState('');
const [result, setResult] = useState('Resultado pendiente');
const [loading, setLoading] = useState(false);
const [drawerVisible, setDrawerVisible] = useState(false);
```

Cada estado controla una parte visual:

- `message`: texto que cambia al presionar botones.
- `modalVisible`: abre o cierra el modal.
- `dropdownVisible`: abre o cierra el selector.
- `selectedOption`: guarda la opción seleccionada.
- `firstValue` y `secondValue`: entradas de la calculadora.
- `result`: resultado de la operación.
- `loading`: muestra el indicador de carga.
- `drawerVisible`: abre o cierra el drawer lateral.

### 5.2 Safe area

La app usa:

```jsx
const insets = useSafeAreaInsets();
```

Esto es importante para Android e iPhone porque cada dispositivo puede tener barra superior, notch, isla dinámica o barra inferior de gestos. En los estilos se usa `topInset` y `bottomInset` para evitar que el contenido quede debajo de esas zonas.

En Home, el contenedor principal reserva la parte superior:

```jsx
screen: {
  flex: 1,
  backgroundColor: colors.background,
  paddingTop: topInset,
}
```

Así el contenido no pasa por debajo de la hora, señal o batería en iPhone.

### 5.3 Botones con `onPress`

Los botones ejecutan acciones al tocarlos:

```jsx
<Pressable
  style={styles.primaryButton}
  onPress={() => setMessage('Botón principal activo.')}>
```

`Pressable` es un componente de React Native usado para detectar pulsaciones. Se usa en lugar de un botón HTML porque funciona de forma nativa en Android, iOS y web.

### 5.4 Modal o diálogo

El modal se controla con `modalVisible`:

```jsx
<Modal
  animationType="fade"
  transparent
  visible={modalVisible}
  onRequestClose={() => setModalVisible(false)}>
```

Conceptos clave:

- `animationType="fade"`: animación suave.
- `transparent`: permite ver un overlay detrás.
- `visible`: decide si se muestra.
- `onRequestClose`: necesario para Android, por ejemplo al usar el botón atrás.

### 5.5 Dropdown compatible

El dropdown se simula con un `Modal` y una lista de opciones:

```jsx
{dropdownOptions.map((option) => (
  <Pressable
    key={option}
    onPress={() => {
      setSelectedOption(option);
      setDropdownVisible(false);
    }}>
```

Este enfoque funciona de manera estable en Android, iOS y web porque no depende de un selector nativo específico de cada plataforma.

### 5.6 Calculadora básica

La calculadora usa entradas controladas:

```jsx
<TextInput
  keyboardType="numeric"
  onChangeText={setFirstValue}
  value={firstValue}
/>
```

Luego convierte los textos a números:

```jsx
const a = Number(firstValue.replace(',', '.'));
const b = Number(secondValue.replace(',', '.'));
```

La función `calculate` valida datos antes de operar:

```jsx
if (!firstValue || !secondValue || !numericValues.valid) {
  setResult('Ingresa dos números válidos.');
  return;
}

if (operation === 'divide' && numericValues.b === 0) {
  setResult('No se puede dividir entre cero.');
  return;
}
```

Esto evita errores comunes, como intentar dividir entre cero o calcular con campos vacíos.

### 5.7 Scroll y loading

La pantalla usa `ScrollView` para permitir desplazamiento vertical:

```jsx
<ScrollView
  ref={scrollRef}
  contentContainerStyle={styles.content}
  onScroll={handleScroll}
  scrollEventThrottle={16}>
```

También usa `FlatList` para mostrar elementos repetidos:

```jsx
<FlatList
  data={listItems}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (...)}
  scrollEnabled={false}
/>
```

En este caso `FlatList` no tiene scroll propio porque está dentro del `ScrollView`. Se usa solo para renderizar una lista ordenada.

El loading se activa con:

```jsx
const showLoading = () => {
  setLoading(true);
  setTimeout(() => setLoading(false), 1200);
};
```

Y se muestra con:

```jsx
{loading ? <ActivityIndicator color={colors.accent} size="large" /> : null}
```

### 5.8 Botón flotante para volver arriba

Cuando el usuario baja en la pantalla, aparece un botón flotante:

```jsx
const handleScroll = ({ nativeEvent }) => {
  const shouldShow = nativeEvent.contentOffset.y > 160;
  setShowScrollTop((current) => (current === shouldShow ? current : shouldShow));
};
```

Al presionarlo:

```jsx
scrollRef.current?.scrollTo({ y: 0, animated: true });
```

Esto mejora la navegación en pantallas largas.

### 5.9 Drawer lateral

El drawer se implementa con `Modal`, `Animated.View` y una animación horizontal:

```jsx
const drawerProgress = useRef(new Animated.Value(0)).current;
```

La posición se calcula con interpolación:

```jsx
const drawerTranslateX = drawerProgress.interpolate({
  inputRange: [0, 1],
  outputRange: [-drawerWidth, 0],
});
```

Cuando se abre:

```jsx
Animated.timing(drawerProgress, {
  duration: 220,
  toValue: 1,
  useNativeDriver: true,
}).start();
```

Cuando se cierra:

```jsx
Animated.timing(drawerProgress, {
  duration: 180,
  toValue: 0,
  useNativeDriver: true,
}).start(...);
```

El drawer usa `navigationBarTranslucent` para respetar mejor la barra inferior en Android:

```jsx
<Modal
  animationType="none"
  navigationBarTranslucent
  presentationStyle="overFullScreen"
  transparent
  visible={drawerVisible}>
```

Además, el estilo agrega espacio inferior:

```jsx
paddingBottom: bottomInset + 20
```

Esto evita que el contenido choque con la barra de gestos del teléfono.

Esta aplicación ya no incluye una pantalla independiente de evidencias en `app/(tabs)/explore.jsx`. El diseño actual mantiene las rutas principales `Home`, `Perfil` y `Ajustes` dentro de la navegación de tabs.

## 6. Pantalla Perfil: `app/(tabs)/profile.jsx`

La pantalla Perfil evidencia que la navegación inferior y el drawer pueden llevar a otra pantalla.

Partes importantes:

- Usa `Ionicons` para mostrar un avatar.
- Usa `useSafeAreaInsets` para separar el contenido de la barra superior.
- Usa tarjetas `infoBox` para mostrar información del proyecto.

## 7. Pantalla Ajustes: `app/(tabs)/settings.jsx`

Esta pantalla muestra controles interactivos:

```jsx
const [notifications, setNotifications] = useState(true);
const { colors, isDark, setDarkMode } = useAppTheme();
```

### 7.1 Switch de notificaciones

```jsx
<Switch
  {...switchColors}
  value={notifications}
  onValueChange={setNotifications}
/>
```

`Switch` cambia un valor booleano: `true` o `false`.

### 7.2 Switch de modo oscuro

```jsx
<Switch
  {...switchColors}
  value={isDark}
  onValueChange={setDarkMode}
/>
```

Este switch cambia el tema global de la app. Los colores se actualizan porque vienen del contexto `useAppTheme`.

También se definieron colores para que el switch se vea bien en iPhone:

```jsx
const switchColors = {
  ios_backgroundColor: colors.border,
  thumbColor: colors.card,
  trackColor: {
    false: colors.border,
    true: colors.accent,
  },
};
```

## 8. Pantalla Detalle: `app/detail.jsx`

Esta pantalla demuestra Stack Navigation. Se puede abrir desde Home o desde el drawer.

La navegación se hace con:

```jsx
<Link href="/detail" asChild>
```

Y para volver:

```jsx
<Link href="/" dismissTo asChild>
```

`Link` pertenece a Expo Router y permite navegar usando rutas de archivos.

## 9. Tema y modo oscuro

### 9.1 `hooks/use-app-theme.jsx`

Este archivo define las paletas de colores:

```jsx
const palettes = {
  light: {
    accent: '#0A7EA4',
    background: '#F4F7F8',
    card: '#FFFFFF',
  },
  dark: {
    accent: '#54C7EC',
    background: '#101418',
    card: '#182128',
  },
};
```

Luego crea un contexto:

```jsx
const AppThemeContext = createContext(null);
```

Y lo comparte con:

```jsx
<AppThemeContext.Provider value={value}>
```

Esto permite que todas las pantallas usen:

```jsx
const { colors, isDark, setDarkMode } = useAppTheme();
```

Así no se repiten colores manualmente en cada archivo.

### 9.2 `hooks/use-theme-color.js`

Este hook toma el tema actual del sistema y devuelve un color de `constants/theme.js`.

Se usa principalmente en componentes reutilizables como `ThemedText` y `ThemedView`.

## 10. Componentes reutilizables

### 10.1 `components/haptic-tab.jsx`

Este componente personaliza los botones de la barra inferior:

```jsx
if (process.env.EXPO_OS === 'ios') {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}
```

Solo activa vibración háptica en iOS. En Android y web mantiene el comportamiento normal.

### 10.2 `components/ui/icon-symbol.jsx`

Este archivo se usa como fallback para Android y web. Convierte nombres tipo SF Symbols a Material Icons:

```jsx
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'person.crop.circle': 'person',
  'gearshape.fill': 'settings',
};
```

Android y web no usan SF Symbols de Apple, por eso se mapean a Material Icons.

### 10.3 `components/ui/icon-symbol.ios.jsx`

Este archivo es específico para iOS. React Native/Expo carga automáticamente el archivo `.ios.jsx` cuando corre en iPhone.

```jsx
import { SymbolView } from 'expo-symbols';
```

En iOS usa símbolos nativos de Apple:

```jsx
<SymbolView
  weight={weight}
  tintColor={color}
  name={name}
/>
```

Este es un ejemplo claro de adaptación por plataforma.

### 10.4 `components/themed-text.jsx` y `components/themed-view.jsx`

Son componentes reutilizables que aplican colores según el tema:

```jsx
const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
```

Sirven para escribir componentes que cambian automáticamente entre modo claro y oscuro.

## 11. Consideraciones para Android, iPhone y web

### Android

- `android.edgeToEdgeEnabled` está activo en `app.json`, por eso se debe cuidar el espacio superior e inferior.
- El drawer usa `navigationBarTranslucent` y `bottomInset` para no quedar cortado por la barra inferior.
- `onRequestClose` en los modales es importante para manejar el botón atrás.
- Los iconos de tabs usan Material Icons mediante `icon-symbol.jsx`.

### iPhone

- La barra de estado puede ser transparente, por eso se usa `useSafeAreaInsets`.
- Los tabs tienen retroalimentación háptica con `expo-haptics`.
- Los iconos pueden usar SF Symbols mediante `icon-symbol.ios.jsx`.
- Los `Switch` necesitan colores explícitos para verse bien sobre fondos claros y oscuros.

### Web

- Expo permite correr el proyecto con `npm run web`.
- Los componentes como `View`, `Text`, `Pressable`, `ScrollView` y `Modal` tienen equivalentes en React Native Web.
- En web se usa el fallback de iconos Material Icons.
- `use-color-scheme.web.js` espera a que la app hidrate antes de leer el tema del sistema, evitando diferencias entre render inicial y cliente.

## 12. Archivos que no se deben modificar normalmente

- `node_modules/`: dependencias instaladas. No se edita manualmente.
- `package-lock.json`: lo actualiza npm cuando se instalan dependencias.
- `.expo/`: carpeta generada por Expo durante la ejecución.

## 13. Resumen del flujo de la aplicación

1. Expo inicia desde `expo-router/entry`.
2. Expo Router lee la carpeta `app/`.
3. `app/_layout.jsx` monta el tema global y el stack principal.
4. `app/(tabs)/_layout.jsx` monta la navegación inferior.
5. `index.jsx` muestra la pantalla principal con los componentes del taller.
6. Desde Home se puede abrir modal, dropdown, drawer, detalle y usar la calculadora.
7. `settings.jsx` permite cambiar el modo oscuro mediante el contexto global.
8. Los estilos se recalculan con los colores del tema y los safe areas del dispositivo.

## 14. Comandos útiles

Desde la carpeta `Prueba`:

```bash
npm install
npm run start
npm run android
npm run ios
npm run web
npm run lint
```

`npm run lint` revisa errores de estilo o código con la configuración de Expo.

