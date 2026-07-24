import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Clock, History, MoreVertical } from 'lucide-react-native';
import { colors } from '../theme';

const mockHistory = [
  { id: 1, date: '21 Noyabr', time: '14:30', service: 'Soch Qisqartirish', barber: 'Dilshod', status: 'upcoming', price: 50000 },
  { id: 2, date: '10 Noyabr', time: '11:00', service: 'Soch va Soqol', barber: 'Aziz', status: 'completed', price: 70000 },
  { id: 3, date: '25 Oktabr', time: '16:00', service: 'Soqol Olish', barber: 'Rustam', status: 'completed', price: 30000 },
];

const MyBookings: React.FC = () => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return <View style={[styles.badge, styles.badgeSuccess]}><Text style={styles.badgeSuccessText}>Bajarildi</Text></View>;
      case 'upcoming': return <View style={[styles.badge, styles.badgePrimary]}><Text style={styles.badgePrimaryText}>Kutilmoqda</Text></View>;
      default: return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mening Navbatlarim</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {mockHistory.map(item => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.timeContainer}>
                {item.status === 'completed' ? <History color={colors.textMuted} size={16} /> : <Clock color={colors.primary} size={16} />}
                <Text style={[styles.dateText, item.status === 'upcoming' && { color: colors.primary }]}>
                  {item.date} • {item.time}
                </Text>
              </View>
              {getStatusBadge(item.status)}
            </View>
            
            <View style={styles.cardBody}>
              <View>
                <Text style={styles.serviceName}>{item.service}</Text>
                <Text style={styles.barberName}>Usta: {item.barber}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.price}>{item.price.toLocaleString()} so'm</Text>
                {item.status === 'completed' && (
                  <TouchableOpacity style={{ marginTop: 5 }}>
                    <Text style={{ color: colors.accent, fontSize: 13, fontWeight: '600' }}>Baho berish ⭐️</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgDark,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    color: colors.textMain,
    fontSize: 22,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 15,
  },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    marginBottom: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 10,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    color: colors.textMain,
    fontWeight: 'bold',
    fontSize: 15,
    marginLeft: 8,
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  serviceName: {
    color: colors.textMain,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  barberName: {
    color: colors.textMuted,
    fontSize: 13,
  },
  price: {
    color: colors.textMain,
    fontWeight: 'bold',
    fontSize: 15,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeSuccess: { backgroundColor: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.3)' },
  badgeSuccessText: { color: colors.success, fontSize: 12, fontWeight: 'bold' },
  badgePrimary: { backgroundColor: 'rgba(139, 92, 246, 0.1)', borderColor: 'rgba(139, 92, 246, 0.3)' },
  badgePrimaryText: { color: colors.primary, fontSize: 12, fontWeight: 'bold' },
});

export default MyBookings;
