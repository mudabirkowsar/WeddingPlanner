import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import ThemeButton from '../components/ThemeButton';
import { Colors } from '../constants/Colors';
import { saveUser } from '../storage/StorageService';
import { Ionicons } from '@expo/vector-icons'; // ✅ Use Expo's built-in version

const AuthScreen = ({ setIsLoggedIn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [error, setError] = useState('');

  const handleAuth = async () => {
    setError('');

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    const user = { email, userId: email.split('@')[0], date: new Date().toISOString() };
    await saveUser(user);
    setIsLoggedIn(true);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Ionicons name="heart-circle-outline" size={80} color={Colors.primary} style={styles.icon} />
          <Text style={styles.title}>Wedding Planner</Text>
          <Text style={styles.subtitle}>{isLoginMode ? 'Welcome Back!' : 'Start Your Journey'}</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Ionicons name="mail-outline" size={20} color={Colors.accent} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Email or Mobile Number"
              placeholderTextColor="#A0A0A0"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Ionicons name="lock-closed-outline" size={20} color={Colors.accent} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#A0A0A0"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <ThemeButton
            title={isLoginMode ? 'Login' : 'Sign Up'}
            onPress={handleAuth}
            iconName={isLoginMode ? 'log-in-outline' : 'person-add-outline'}
            style={styles.authButton}
          />

          <ThemeButton
            title={isLoginMode ? 'Need an Account? Register' : 'Have an Account? Login'}
            onPress={() => setIsLoginMode((prev) => !prev)}
            style={styles.switchButton}
            textStyle={styles.switchText}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.secondary,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  icon: {
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.primary,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.accent,
    marginTop: 5,
  },
  form: {
    width: '100%',
    maxWidth: 400,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.textDark,
  },
  errorText: {
    color: Colors.error,
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '500',
  },
  authButton: {
    marginTop: 10,
  },
  switchButton: {
    backgroundColor: 'transparent',
    shadowOpacity: 0,
    elevation: 0,
    marginTop: 10,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  switchText: {
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 16,
  },
});

export default AuthScreen;
