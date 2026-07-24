import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Scissors, User, ShieldCheck } from 'lucide-react-native';
import { colors } from '../theme';

type RootStackParamList = {
  Home: undefined;
  ClientFlow: undefined;
  AdminDashboard: undefined;
};

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: ProfileScreenNavigationProp;
}

const { width } = Dimensions.get('window');

const Home: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Scissors color={colors.primary} size={48} />
          <Text style={styles.title}>BarberUz</Text>
          <Text style={styles.subtitle}>Premial Sartaroshxona Xizmatlari</Text>
        </View>

        <TouchableOpacity 
          style={styles.card}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('ClientFlow')}
        >
          <View style={[styles.iconContainer, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
            <User color={colors.secondary} size={40} />
          </View>
          <Text style={styles.cardTitle}>Mijoz</Text>
          <Text style={styles.cardDesc}>O'zingizga qulay vaqtni tanlang va navbatsiz xizmatdan foydalaning.</Text>
          <View style={[styles.btn, styles.btnPrimary]}>
            <Text style={styles.btnText}>Vaqtni Band Qilish</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.card}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('AdminDashboard')}
        >
          <View style={[styles.iconContainer, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
            <ShieldCheck color={colors.accent} size={40} />
          </View>
          <Text style={styles.cardTitle}>Admin</Text>
          <Text style={styles.cardDesc}>Bugungi mijozlar ro'yxati va ish jadvalingizni boshqaring.</Text>
          <View style={[styles.btn, styles.btnOutline]}>
            <Text style={[styles.btnText, { color: colors.accent }]}>Tizimga Kirish</Text>
          </View>
        </TouchableOpacity>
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
    width: width - 40,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconContainer: {
    padding: 16,
    borderRadius: 50,
    marginBottom: 16,
  },
  cardTitle: {
    color: colors.textMain,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardDesc: {
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  btn: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnPrimary: {
    backgroundColor: colors.primary,
  },
  btnOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.accent,
  },
  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  }
});

export default Home;
