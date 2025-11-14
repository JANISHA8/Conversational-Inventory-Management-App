import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Avatar, List, Divider } from 'react-native-paper';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../theme/colors';

export const SettingsScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <Avatar.Icon icon="account" size={64} style={styles.avatar} />
        <View>
          <Text variant="titleLarge" style={styles.profileName}>{user?.name || 'User'}</Text>
          <Text style={styles.profileStore}>Sharma General Store</Text>
        </View>
      </View>
      
      {/* Account Section */}
      <Text style={styles.sectionTitle}>Account</Text>
      <List.Section style={styles.listSection}>
        <List.Item
          title="Profile"
          description={user?.name}
          left={() => <List.Icon icon="account-circle-outline" />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {}}
        />
        <Divider />
        <List.Item
          title="Business Info"
          description="Sharma General Store"
          left={() => <List.Icon icon="storefront-outline" />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {}}
        />
        <Divider />
        <List.Item
          title="Phone Number"
          description={user?.mobile}
          left={() => <List.Icon icon="phone-outline" />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {}}
        />
      </List.Section>
      
      {/* Preferences Section */}
      <Text style={styles.sectionTitle}>Preferences</Text>
      <List.Section style={styles.listSection}>
        <List.Item
          title="Language"
          description="English"
          left={() => <List.Icon icon="translate" />}
          onPress={() => {}}
        />
        <Divider />
        <List.Item
          title="Voice Settings"
          description="Neutral Accent"
          left={() => <List.Icon icon="microphone-settings" />}
          onPress={() => {}}
        />
        <Divider />
        <List.Item
          title="Notifications"
          description="Enabled"
          left={() => <List.Icon icon="bell-outline" />}
          onPress={() => {}}
        />
      </List.Section>
      
      {/* ... Support Section ... */}
      
      <Button mode="outlined" onPress={logout} style={styles.logoutButton}>
        Logout
      </Button>
    </ScrollView>
  );
};
// ... (Add detailed styles)