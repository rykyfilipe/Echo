import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native'
import { theme } from '../../theme/colors';
import { useRouter } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';

const Login = () => {
    const scheme = useColorScheme();
    const colors = scheme === 'dark' ? theme.dark : theme.light;
    const router = useRouter();
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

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
        <Text style={[styles.title, { color: colors.textPrimary }]}>Welcome Back</Text>
      </View>

      {/* Form inputs */}
      <View style={styles.formContainer}>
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
        
        {/* Forgot Password link */}
        <Pressable onPress={() => router.push('/auth/forgotPassword')}>
          <Text style={[styles.forgotPassword, { color: colors.accent }]}>
            Forgot Password?
          </Text>
        </Pressable>
      </View>

      {/* Login Button */}
      <View style={styles.bottomSection}>
        <Pressable 
          style={({ pressed }) => [
            styles.button,
            { 
              backgroundColor: colors.accent,
              opacity: pressed ? 0.8 : 1,
            }
          ]}
          onPress={() => console.log('Login pressed')}
        >
          <Text style={[styles.buttonText, { color: colors.buttonText }]}>
            Log In
          </Text>
        </Pressable>

        {/* Sign up link */}
        <View style={styles.signupContainer}>
          <Text style={[styles.signupText, { color: colors.textPrimary }]}>
            Don't have an account?{' '}
          </Text>
          <Pressable onPress={() => router.push('/auth/register')}>
            <Text style={[styles.signupLink, { color: colors.accent }]}>
              Sign up
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default Login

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
    maxHeight: 250,
  },
  input: {
    width: '100%',
    borderBottomWidth: 1.5,
    paddingVertical: 12,
    fontSize: 16,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    fontWeight: '600',
    fontSize: 15,
    marginTop: -8,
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
  signupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signupText: {
    fontSize: 15,
  },
  signupLink: {
    fontWeight: 'bold',
    fontSize: 15,
  },
})