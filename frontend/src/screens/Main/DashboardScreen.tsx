import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Avatar, IconButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { MainAppStackParamList } from '../../navigation/types';
import { useVoiceStore } from '../../context/VoiceContext';
import { AppIntent } from '../../services/IntentEngine';
import { colors } from '../../theme/colors';

type NavProps = StackNavigationProp<MainAppStackParamList, 'Dashboard'>;

export const DashboardScreen = () => {
  const navigation = useNavigation<NavProps>();
  const { onIntentDetected } = useVoiceStore();

  // Voice Intent Handler
  useEffect(() => {
    const unsubscribe = onIntentDetected((intent: AppIntent) => {
      console.log('Dashboard received intent:', intent);
      switch (intent.intent) {
        case 'ADD_ITEM':
          navigation.navigate('AddItem', {
            name: intent.itemName,
            quantity: intent.quantity,
            unit: intent.unit,
          });
          break;
        case 'NAVIGATE':
          if (intent.screen === 'Inventory') navigation.navigate('Inventory');
          if (intent.screen === 'Reports') navigation.navigate('Reports');
          // etc.
          break;
      }
    });
    return () => unsubscribe(); // Cleanup
  }, [navigation, onIntentDetected]);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text variant="headlineMedium" style={styles.headerTitle}>Hi Rajesh!</Text>
          <Text style={styles.headerSubtitle}>Ready to manage inventory?</Text>
        </View>
        <View style={styles.headerIcons}>
          <IconButton icon="bell-outline" size={24} onPress={() => {}} />
          <IconButton icon="cog-outline" size={24} onPress={() => navigation.navigate('Settings')} />
        </View>
      </View>
      
      {/* Stats Cards */}
      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text variant="headlineSmall" style={styles.statValue}>248</Text>
          <Text style={styles.statLabel}>Total Items</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="headlineSmall" style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Low Stock</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="headlineSmall" style={styles.statValue}>₹45K</Text>
          <Text style={styles.statLabel}>Value</Text>
        </Card>
      </View>
      
      {/* Quick Actions */}
      <Text variant="titleMedium" style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActionsRow}>
        <Card style={styles.quickActionCard} onPress={() => navigation.navigate('AddItem')}>
          <Avatar.Icon icon="plus" style={styles.quickActionIcon} />
          <Text style={styles.quickActionLabel}>Add Item</Text>
        </Card>
        <Card style={styles.quickActionCard} onPress={() => navigation.navigate('Inventory')}>
          <Avatar.Icon icon="package-variant" style={styles.quickActionIcon} />
          <Text style={styles.quickActionLabel}>View Stock</Text>
        </Card>
      </View>
      <View style={styles.quickActionsRow}>
        <Card style={styles.quickActionCard} onPress={() => navigation.navigate('ReorderAlerts')}>
          <Avatar.Icon icon="bell-ring" style={styles.quickActionIcon} />
          <Text style={styles.quickActionLabel}>Reorder</Text>
        </Card>
        <Card style={styles.quickActionCard} onPress={() => navigation.navigate('Reports')}>
          <Avatar.Icon icon="file-chart" style={styles.quickActionIcon} />
          <Text style={styles.quickActionLabel}>Reports</Text>
        </Card>
      </View>
      
      {/* AI Insight */}
      <Card style={styles.aiCard} onPress={() => navigation.navigate('AiInsights')}>
        <Card.Content style={styles.aiCardContent}>
          <Avatar.Icon icon="brain" style={styles.aiIcon} />
          <View style={{ flex: 1 }}>
            <Text variant="titleMedium" style={styles.aiTitle}>AI Insight</Text>
            <Text style={styles.aiSubtitle}>15 items need restocking. Predicted stock out in 3 days.</Text>
          </View>
        </Card.Content>
      </Card>
      
      {/* Recent Activity */}
      <Text variant="titleMedium" style={styles.sectionTitle}>Recent Activity</Text>
      <Card style={styles.recentCard}>
        <Card.Content style={styles.recentCardContent}>
          <Avatar.Icon icon="plus-circle" style={styles.recentIcon} />
          <View>
            <Text>Added: Parle-G Biscuits</Text>
            <Text style={styles.recentTime}>2 hours ago</Text>
          </View>
        </Card.Content>
      </Card>

    </ScrollView>
  );
};
// ... (Add detailed styles matching the wireframe)