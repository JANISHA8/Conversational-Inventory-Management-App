import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, ToggleButton, IconButton } from 'react-native-paper';
import { ReportChart } from '../../components/ReportChart'; // Reusable chart component
import { colors } from '../../theme/colors';

export const ReportsScreen = () => {
  const [period, setPeriod] = useState('Weekly');
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <ToggleButton.Row onValueChange={setPeriod} value={period}>
          <ToggleButton icon={() => <Text>Daily</Text>} value="Daily" />
          <ToggleButton icon={() => <Text>Weekly</Text>} value="Weekly" />
          <ToggleButton icon={() => <Text>Monthly</Text>} value="Monthly" />
        </ToggleButton.Row>
        <IconButton icon="download" onPress={() => {}} />
      </View>

      {/* Stats Cards */}
      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={styles.statLabel}>Total Revenue</Text>
          <Text style={styles.statValue}>₹1.31L</Text>
          <Text style={styles.statTrendUp}>+12.5%</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statLabel}>Total Sales</Text>
          <Text style={styles.statValue}>1,248</Text>
          <Text style={styles.statTrendUp}>+8.3%</Text>
        </Card>
      </View>
      
      {/* Voice Report */}
      <Card style={styles.voiceCard}>
        <Card.Title title="Voice Generated Report" left={() => <IconButton icon="microphone" />} />
        <Card.Content>
          <Text>Get a voice summary of your business performance</Text>
          <Button mode="contained-tonal" onPress={() => {}} style={styles.voiceButton}>
            Generate Voice Report
          </Button>
        </Card.Content>
      </Card>
      
      {/* Sales Trend */}
      <Text style={styles.sectionTitle}>Sales Trend</Text>
      <ReportChart type="line" />
      
      {/* Category Performance */}
      <Text style={styles.sectionTitle}>Category Performance</Text>
      <ReportChart type="bar" />
      
      {/* Top Performers */}
      <Text style={styles.sectionTitle}>Top Selling Items</Text>
      {/* ... (FlatList of top-selling item cards) ... */}
    </ScrollView>
  );
};
// ... (Add detailed styles)