import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, Avatar } from 'react-native-paper';
import { colors } from '../../theme/colors';

export const AiInsightsScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>Key Insights</Text>
      
      <Card style={styles.insightCard}>
        <Card.Content style={styles.insightContent}>
          <Avatar.Icon icon="alert-octagon" style={{backgroundColor: '#FFEBEE'}} />
          <View style={styles.insightText}>
            <Text variant="titleMedium">Stock Alert Prediction</Text>
            <Text>15 items will run out of stock in next 3 days</Text>
            <Button mode="contained-tonal" onPress={() => {}} style={styles.insightButton}>View Items</Button>
          </View>
        </Card.Content>
      </Card>
      
      <Card style={styles.insightCard}>
        {/* ... Demand Surge Expected ... */}
      </Card>
      
      <Card style={styles.insightCard}>
        {/* ... Slow Moving Items ... */}
      </Card>
      
      <Card style={[styles.insightCard, styles.purpleCard]}>
        <Card.Content style={styles.insightContent}>
          <Avatar.Icon icon="lightbulb-on" style={{backgroundColor: '#EDE7F6'}} />
          <View style={styles.insightText}>
            <Text variant="titleMedium" style={styles.purpleText}>New Product Opportunity</Text>
            <Text style={styles.purpleText}>Organic snacks trending in your area</Text>
            <Button mode="contained-tonal" onPress={() => {}} style={[styles.insightButton, styles.purpleButton]}>Explore</Button>
          </View>
        </Card.Content>
      </Card>
      
      <Text style={styles.sectionTitle}>Stock Filling Recommendations</Text>
      {/* ... (FlatList of recommendation cards) ... */}
      
      <Text style={styles.sectionTitle}>New Product Recommendations</Text>
      <Card style={[styles.productCard, styles.purpleCard]}>
        <Card.Title title="Organic Oats" subtitle="Health Food" left={() => <Avatar.Icon icon="cart" />} />
        <Card.Content>
          <Text style={styles.purpleText}>Why add this? Growing demand in locality</Text>
          <Text style={styles.purpleText}>Potential: +15% profit margin</Text>
          <Button mode="contained" style={styles.addButton}>Add to inventory</Button>
        </Card.Content>
      </Card>
      {/* ... (More purple recommendation cards) ... */}

    </ScrollView>
  );
};
// ... (Add detailed styles)