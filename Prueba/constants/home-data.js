export const dropdownOptions = ['React Native', 'Expo', 'React Navigation', 'TypeScript'];

export const createListItems = (count) =>
  Array.from({ length: count }, (_, index) => ({
    id: String(index + 1),
    title: `Elemento ${index + 1}`,
    description: 'Scroll Loading con FlatList',
  }));
