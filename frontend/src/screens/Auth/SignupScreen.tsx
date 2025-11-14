import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/types';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../theme/colors';

type NavProps = StackNavigationProp<RootStackParamList, 'Signup'>;

export const SignupScreen = () => {
  const navigation = useNavigation<NavProps>();
  const { signup } = useAuth();
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (password !== rePassword) {
      alert("Passwords don't match");
      return;
    }
    setLoading(true);
    try {
      await signup({ mobile, name, address, password });
      // AppNavigator will handle the redirect
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineLarge" style={styles.title}>Signup</Text>
      
      <TextInput label="Mobile No" value={mobile} onChangeText={setMobile} style={styles.input} mode="outlined" />
      <TextInput label="Name" value={name} onChangeText={setName} style={styles.input} mode="outlined" />
      <TextInput label="Address" value={address} onChangeText={setAddress} style={styles.input} mode="outlined" />
      <TextInput label="Create Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} mode="outlined" />
      <TextInput label="Re-enter Password" value={rePassword} onChangeText={setRePassword} secureTextEntry style={styles.input} mode="outlined" />
      
      <Button
        mode="contained"
        onPress={handleSignup}
        style={styles.button}
        loading={loading}
        disabled={loading}>
        Signup
      </Button>
      
      <View style={styles.footer}>
        <Text>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
// ... (Use similar styles as LoginScreen)