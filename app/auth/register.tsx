import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native'
import { theme } from '../../theme/colors';
import { useRouter } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Register = () => {
    const scheme = useColorScheme();
    const colors = scheme === 'dark' ? theme.dark : theme.light;
    const router = useRouter();
    
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignUp = async () => {

        if(!name || !email || !password) {
            alert('Please fill in all fields');
            return;
        }

        AsyncStorage.setItem('user', JSON.stringify({ name, email }));
        alert(`Sign up with\nName: ${name}\nEmail: ${email}`);
        router.push('/home'); 
    }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header with logo and title */}
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: colors.accent }]}>
          <MaterialIcons 
            name="keyboard-voice" 
            size={32} 
            color={colors.buttonText}
          />
        </View>      
        <Text style={[styles.appName, { color: colors.textPrimary }]}>QuickVoice</Text> 
        <Text style={[styles.title, { color: colors.textPrimary }]}>Create Account</Text>
      </View>

      {/* Form inputs */}
      <View style={styles.formContainer}>
        <TextInput 
          placeholder='Name'
          value={name}
          onChangeText={setName}
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { 
            borderBottomColor: colors.textSecondary,
            color: colors.textPrimary,
          }]}
        />
        <TextInput 
          placeholder='Email'
          value={email}
          onChangeText={setEmail}
          keyboardType='email-address'
          autoCapitalize='none'
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { 
            borderBottomColor: colors.textSecondary,
            color: colors.textPrimary,
          }]}
        />
        <TextInput 
          placeholder='Password'
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
          autoCapitalize='none'
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { 
            borderBottomColor: colors.textSecondary,
            color: colors.textPrimary,
          }]}
        />
      </View>

      {/* Sign Up Button */}
      <View style={styles.bottomSection}>
        <Pressable 
          style={({ pressed }) => [
            styles.button,
            { 
              backgroundColor: colors.accent,
              opacity: pressed ? 0.8 : 1,
            }
          ]}
          onPress={handleSignUp}
        >
          <Text style={[styles.buttonText, { color: colors.buttonText }]}>
            Sign Up
          </Text>
        </Pressable>

        {/* Login link */}
        <View style={styles.loginContainer}>
          <Text style={[styles.loginText, { color: colors.textPrimary }]}>
            Already have an account?{' '}
          </Text>
          <Pressable onPress={() => router.push('/auth/login')}>
            <Text style={[styles.loginLink, { color: colors.accent }]}>
              Log in
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default Register

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    gap: 12,
    marginTop: 20,
  },
  iconContainer: {
    padding: 16,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 24,
  },
  formContainer: {
    width: '100%',
    gap: 24,
    flex: 1,
    justifyContent: 'center',
    maxHeight: 300,
  },
  input: {
    width: '100%',
    borderBottomWidth: 1.5,
    paddingVertical: 12,
    fontSize: 16,
  },
  bottomSection: {
    width: '100%',
    alignItems: 'center',
    gap: 20,
  },
  button: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    fontSize: 15,
  },
  loginLink: {
    fontWeight: 'bold',
    fontSize: 15,
  },
});