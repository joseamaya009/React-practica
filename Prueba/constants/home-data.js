export const dropdownOptions = ['React Native', 'Expo', 'React Navigation', 'TypeScript'];

export const listItems = Array.from({ length: 18 }, (_, index) => ({
  id: String(index + 1),
  title: `Elemento ${index + 1}`,
  description: 'Fila de ejemplo para evidenciar scroll vertical.',
}));
