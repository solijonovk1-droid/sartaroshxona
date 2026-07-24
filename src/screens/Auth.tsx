import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { ShieldCheck, Phone } from 'lucide-react-native';
import { colors } from '../theme';
import { useAuth } from '../context/AuthContext';
import * as Notifications from 'expo-notifications';

const AuthScreen: React.FC = () => {
  const { login } = useAuth();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');

  const handleSendCode = () => {
    if (phone.length < 9) {
      Alert.alert('Xato', "Iltimos, to'g'ri raqam kiriting");
      return;
    }
    setStep(2);
    // Simulate sending OTP push notification
    Notifications.scheduleNotificationAsync({
      content: {
        title: "Tizimga kirish 🔐",
        body: "Sizning tasdiqlash kodingiz: 1234",
      },
      trigger: null, // Send immediately
    });
  };

  const handleVerify = () => {
    if (otp === '1234') {
      // Mock logic: if phone ends with 99, consider as admin
      const role = phone.endsWith('99') ? 'admin' : 'client';
      login(role);
    } else {
      Alert.alert('Xato', "Kod noto'g'ri. (1234 ni kiriting)");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <ShieldCheck color={colors.primary} size={64} />
          <Text style={styles.title}>BarberUz</Text>
          <Text style={styles.subtitle}>Tizimga kirish</Text>
        </View>

        <View style={styles.card}>
          {step === 1 ? (
            <>
              <Text style={styles.label}>Telefon raqamingiz</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.prefix}>+998</Text>
                <TextInput 
                  style={styles.input}
                  keyboardType="phone-pad"
                  placeholder="90 123 45 67"
                  placeholderTextColor={colors.textMuted}
                  value={phone}
                  onChangeText={setPhone}
                  maxLength={9}
                />
              </View>

              <TouchableOpacity style={styles.btn} onPress={handleSendCode}>
                <Text style={styles.btnText}>Kodni olish</Text>
              </TouchableOpacity>
              <Text style={styles.hint}>Admin bo'lib kirish uchun raqam oxiri "99" bo'lishi kerak.</Text>
            </>
          ) : (
            <>
              <Text style={styles.label}>SMS kodni kiriting</Text>
              <View style={styles.inputContainer}>
                <TextInput 
                  style={[styles.input, { textAlign: 'center', fontSize: 24, letterSpacing: 10 }]}
                  keyboardType="number-pad"
                  placeholder="----"
                  placeholderTextColor={colors.textMuted}
                  value={otp}
                  onChangeText={setOtp}
                  maxLength={4}
                />
              </View>

              <TouchableOpacity style={styles.btn} onPress={handleVerify}>
                <Text style={styles.btnText}>Tasdiqlash</Text>
              </TouchableOpacity>
              
              <TouchableOpacity onPress={() => setStep(1)} style={{ marginTop: 20 }}>
                <Text style={{ color: colors.primary, textAlign: 'center' }}>Raqamni o'zgartirish</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgDark,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    color: colors.primary,
    fontSize: 40,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 16,
  },
  card: {
    backgroundColor: colors.bgCard,
    width: '100%',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: {
    color: colors.textMain,
    fontSize: 16,
    marginBottom: 10,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  prefix: {
    color: colors.textMain,
    fontSize: 18,
    marginRight: 10,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    paddingRight: 10,
  },
  input: {
    flex: 1,
    color: colors.textMain,
    fontSize: 18,
    paddingVertical: 15,
  },
  btn: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hint: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 15,
  }
});

export default AuthScreen;
