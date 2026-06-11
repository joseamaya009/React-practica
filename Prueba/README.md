# Taller React Native con Expo

Aplicacion movil desarrollada con Expo Router y React Native para demostrar componentes basicos, navegacion y manejo de interfaz en Android/iOS.

## Requisitos

- Node.js instalado.
- Expo Go o un emulador Android/iOS.
- Dependencias instaladas con `npm install`.

## Ejecucion

```bash
npm install
npm run start
```

Desde la consola de Expo se puede abrir la app en Android, iOS, web o Expo Go.

## Funcionalidades implementadas

- Botones con `onPress` y actualizacion de estado.
- Modal informativo con apertura y cierre.
- Dropdown compatible con Android/iOS usando `Modal` y opciones seleccionables.
- Calculadora basica con validacion de entradas numericas.
- Stack Navigation mediante Expo Router hacia la pantalla de detalle.
- Bottom Navigation con pestañas Home, Perfil y Ajustes.
- Drawer lateral personalizado con enlaces a las rutas principales.
- Scroll Loading infinito: al llegar al final se agregan mas elementos por tandas.
- Boton flotante para volver al inicio del scroll.
- Tema claro/oscuro con proveedor de tema de la aplicacion.

## Estructura principal

- `app/_layout.jsx`: configuracion del Stack principal y proveedor de tema.
- `app/(tabs)/_layout.jsx`: configuracion de la navegacion inferior.
- `app/(tabs)/index.jsx`: pantalla Home y coordinacion de estados.
- `components/home/OnPressButtons.jsx`: botones con evento `onPress`.
- `components/home/ModalDialog.jsx`: dialogo o modal informativo.
- `components/home/DropdownPicker.jsx`: selector desplegable compatible con Android/iOS.
- `components/home/Calculator.jsx`: calculadora basica.
- `components/home/StackNavigation.jsx`: acceso a la pantalla de detalle por Stack Navigation.
- `components/home/ScrollLoading.jsx`: listado con carga al hacer scroll.
- `components/home/DrawerMenu.jsx`: menu lateral personalizado.
- `components/home/ScrollTopButton.jsx`: boton flotante para volver arriba.
- `constants/home-data.js`: opciones y generacion de datos para el listado.
- `hooks/use-app-theme.jsx`: estado y colores del tema de la aplicacion.

## Notas tecnicas

La pantalla principal usa componentes separados para mejorar la organizacion del codigo. El teclado se maneja con `KeyboardAvoidingView` y `keyboardDismissMode="on-drag"` para reducir problemas de elementos ocultos al escribir. El dropdown no depende de un `Picker` nativo, por lo que mantiene un comportamiento consistente entre Android e iOS.
