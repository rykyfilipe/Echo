import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native'
import { theme } from '../../theme/colors';
import { useRouter } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';

const ForgotPassword = () => {
    const scheme = useColorScheme();
    const colors = scheme === 'dark' ? theme.dark : theme.light;
    const router = useRouter();
    
    const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header with logo and title */}
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: colors.accent }]}>
          <MaterialIcons 
            name="lock-reset" 
            size={32} 
            color={colors.buttonText}
          />
        </View>      
        <Text style={[styles.title, { color: colors.textPrimary }]}>Forgot Password?</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Enter your email address and we'll send you instructions to reset your password.
        </Text>
      </View>

      {/* Form input */}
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
      </View>

      {/* Reset Password Button */}
      <View style={styles.bottomSection}>
        <Pressable 
          style={({ pressed }) => [
            styles.button,
            { 
              backgroundColor: colors.accent,
              opacity: pressed ? 0.8 : 1,
            }
          ]}
          onPress={() => {
            console.log('Reset password for:', email);
            // Here you would call your reset password API
          }}
        >
          <Text style={[styles.buttonText, { color: colors.buttonText }]}>
            Send Reset Link
          </Text>
        </Pressable>

        {/* Back to login link */}
        <View style={styles.backContainer}>
          <Pressable onPress={() => router.back()}>
            <Text style={[styles.backLink, { color: colors.accent }]}>
              ← Back to Login
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default ForgotPassword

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
    gap: 16,
    marginTop: 20,
    paddingHorizontal: 20,
  },
  iconContainer: {
    padding: 16,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 8,
  },
  formContainer: {
    width: '100%',
    flex: 1,
    justifyContent: 'center',
    maxHeight: 150,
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
  backContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  backLink: {
    fontWeight: 'bold',
    fontSize: 16,
  },
})