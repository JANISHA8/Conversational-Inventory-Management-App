import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, TextInput, IconButton, useTheme } from 'react-native-paper';
import { useRoute, RouteProp } from '@react-navigation/native';
import { MainAppStackParamList } from '../../navigation/types';
import { colors } from '../../theme/colors';

type AddItemRouteProp = RouteProp<MainAppStackParamList, 'AddItem'>;

export const AddItemScreen = () => {
  const route = useRoute<AddItemRouteProp>();
  const theme = useTheme();

  // Pre-fill from voice command if available
  const [itemName, setItemName] = useState(route.params?.name || '');
  const [quantity, setQuantity] = useState(route.params?.quantity?.toString() || '');
  const [unit, setUnit] = useState(route.params?.unit || '');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [supplier, setSupplier] = useState('');
  const [notes, setNotes] = useState('');
  
  const handleAddItem = () => {
    // TODO: Call DatabaseService.addItem
    console.log('Adding item:', { itemName, quantity, unit, price, category });
    // navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.micContainer}>
        <IconButton
          icon="microphone"
          size={48}
          style={styles.micButton}
          iconColor={'#fff'}
          onPress={() => { /* TODO: Trigger voice add */ }}
        />
        <Text variant="titleMedium">Speak to add item</Text>
        <Text variant="bodySmall" style={styles.subtext}>Or fill the form below manually</Text>
      </View>
      
      <View style={styles.form}>
        <TextInput label="Item Name" value={itemName} onChangeText={setItemName} style={styles.input} mode="outlined" />
        
        <View style={styles.row}>
          <TextInput label="Quantity" value={quantity} onChangeText={setQuantity} style={[styles.input, styles.half]} mode="outlined" keyboardType="numeric" />
          <TextInput label="Unit (e.g., kg, pack)" value={unit} onChangeText={setUnit} style={[styles.input, styles.half]} mode="outlined" />
        </View>
        
        <View style={styles.row}>
          <TextInput label="Price (₹)" value={price} onChangeText={setPrice} style={[styles.input, styles.half]} mode="outlined" keyboardType="numeric" />
          <TextInput label="Category" value={category} onChangeText={setCategory} style={[styles.input, styles.half]} mode="outlined" />
        </View>

        <TextInput label="Supplier (Optional)" value={supplier} onChangeText={setSupplier} style={styles.input} mode="outlined" />
        <TextInput label="Notes (Optional)" value={notes} onChangeText={setNotes} style={styles.input} mode="outlined" multiline numberOfLines={3} />
        
        <Button mode="contained" onPress={handleAddItem} style={styles.button}>
          Add to Inventory
        </Button>
        <Button mode="outlined" onPress={() => {}} style={[styles.button, styles.cancelButton]}>
          Cancel
        </Button>
      </View>
    </ScrollView>
  );
};
// ... (Add detailed styles)