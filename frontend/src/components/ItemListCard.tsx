import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Avatar, Chip } from 'react-native-paper';
import { InventoryItem } from '../types';
import { colors } from '../theme/colors';

interface Props {
  item: InventoryItem;
}

export const ItemListCard: React.FC<Props> = ({ item }) => {
  const isLowStock = item.lowStockThreshold && item.quantity < item.lowStockThreshold;

  return (
    <Card style={styles.card}>
      <View style={styles.container}>
        <Avatar.Icon icon="package-variant" style={styles.icon} />
        <View style={styles.mainContent}>
          <Text variant="titleMedium">{item.name}</Text>
          <Text style={styles.category}>{item.category}</Text>
          <View style={styles.detailsRow}>
            <Text style={styles.quantity}>
              {item.quantity} <Text style={styles.unit}>{item.unit}</Text>
            </Text>
            <Text style={styles.price}>
              ₹{item.price} <Text style={styles.unit}>/ {item.unit}</Text>
            </Text>
          </View>
        </View>
        <View style={styles.sideContent}>
          <Avatar.Icon
            icon={item.trend === 'up' ? 'arrow-top-right' : 'arrow-bottom-left'}
            size={24}
            color={item.trend === 'up' ? colors.success : colors.error}
            style={{ backgroundColor: 'transparent' }}
          />
          {isLowStock && (
            <Chip style={styles.lowStockChip} textStyle={styles.lowStockText}>
              Low Stock
            </Chip>
          )}
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
    marginHorizontal: 10,
    backgroundColor: colors.surface,
  },
  container: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
  },
  icon: {
    backgroundColor: '#E3F2FD',
    marginRight: 12,
  },
  mainContent: {
    flex: 1,
  },
  category: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  detailsRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 16,
  },
  unit: {
    fontSize: 12,
    fontWeight: 'normal',
    color: colors.textSecondary,
  },
  sideContent: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: '100%',
  },
  lowStockChip: {
    backgroundColor: '#FFF0ED',
    marginTop: 8,
  },
  lowStockText: {
    color: colors.lowStock,
    fontSize: 10,
    fontWeight: 'bold',
  },
});