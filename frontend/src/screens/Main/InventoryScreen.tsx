import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Searchbar, Chip, FAB, IconButton } from 'react-native-paper';
import { ItemListCard } from '../../components/ItemListCard'; // Reusable component
import { colors } from '../../theme/colors';

// Mock Data
const MOCK_ITEMS = [
  { id: '1', name: 'Tata Salt', category: 'Grocery', qty: 150, unit: 'kg', price: 20, trend: 'up' },
  { id: '2', name: 'Parle G Biscuits', category: 'Snacks', qty: 245, unit: 'packs', price: 10, trend: 'up' },
  { id: '3', name: 'Amul Butter', category: 'Grocery', qty: 8, unit: 'packs', price: 50, trend: 'down', lowStock: true },
  // ... more items
];
const CATEGORIES = ['All', 'Grocery', 'Snacks', 'Beverages', 'Personal Care'];

export const InventoryScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = MOCK_ITEMS.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (activeCategory === 'All' || item.category === activeCategory)
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search items..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />
      
      <View style={styles.chipContainer}>
        {CATEGORIES.map(cat => (
          <Chip
            key={cat}
            mode="flat"
            selected={activeCategory === cat}
            onPress={() => setActiveCategory(cat)}
            style={styles.chip}
            selectedColor={activeCategory === cat ? '#fff' : colors.primary}
            textStyle={{ color: activeCategory === cat ? '#fff' : colors.text }}
          >
            {cat}
          </Chip>
        ))}
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ItemListCard item={item} />}
        contentContainerStyle={{ padding: 10 }}
      />
      
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddItem')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchbar: { margin: 10, borderRadius: 12 },
  chipContainer: { flexDirection: 'row', paddingHorizontal: 10, marginBottom: 10 },
  chip: { marginRight: 8, backgroundColor: colors.surface },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: colors.primary,
  },
});