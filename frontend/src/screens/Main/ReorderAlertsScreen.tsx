import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, IconButton } from 'react-native-paper';
import { colors } from '../../theme/colors';

// Mock Data
const ALERTS = [
  { id: '1', name: 'Amul Butter', distributor: 'Amul Dairy', current: 8, cost: 2750, priority: 'Urgent' },
  { id: '2', name: 'Dove Soap', distributor: 'HUL Distributor', current: 12, cost: 1800, priority: 'Urgent' },
];

export const ReorderAlertsScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.subtitle}>4 items need restocking</Text>
      
      <View style={styles.priorityRow}>
        <Card style={styles.priorityCard}>
          <Text style={styles.priorityLabel}>High Priority</Text>
          <Text style={styles.priorityValue}>2</Text>
        </Card>
        <Card style={styles.priorityCard}>
          <Text style={styles.priorityLabel}>Medium Priority</Text>
          <Text style={styles.priorityValue}>2</Text>
        </Card>
      </View>
      
      {ALERTS.map(item => (
        <Card key={item.id} style={styles.alertCard}>
          <Card.Title
            title={item.name}
            subtitle={item.distributor}
            left={() => <IconButton icon="package-variant" style={{backgroundColor: '#FFEFEA'}} />}
            right={() => <Text style={styles.urgentTag}>{item.priority}</Text>}
          />
          <Card.Content>
            <View style={styles.alertDetails}>
              <View>
                <Text style={styles.detailLabel}>Current</Text>
                <Text style={styles.detailValue}>{item.current}</Text>
              </View>
              <View>
                <Text style={styles.detailLabel}>Estimated Cost</Text>
                <Text style={styles.detailValue}>₹{item.cost.toLocaleString()}</Text>
              </View>
            </View>
            <View style={styles.alertActions}>
              <Button mode="contained" icon="whatsapp" style={styles.whatsappButton}>
                WhatsApp Order
              </Button>
              <IconButton icon="phone" mode="contained" style={styles.callButton} />
              <IconButton icon="check" mode="contained-tonal" />
            </View>
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
  );
};
// ... (Add detailed styles)