import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Dimensions } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ArrowLeft, Users, DollarSign, Calendar as CalendarIcon, Clock, MoreVertical, LogOut } from 'lucide-react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors } from '../theme';
import { useAuth } from '../context/AuthContext';

type RootStackParamList = {
  Home: undefined;
  AdminDashboard: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'AdminDashboard'>;
};

const mockAppointments = [
  { id: 1, time: '09:00', client: 'Jahongir To\'rayev', service: 'Soch Qisqartirish', barber: 'Aziz', status: 'completed', price: 50000 },
  { id: 2, time: '10:30', client: 'Beksulton Aliyev', service: 'Soch va Soqol', barber: 'Aziz', status: 'ongoing', price: 70000 },
  { id: 3, time: '11:00', client: 'Sardor Karimov', service: 'Soqol Olish', barber: 'Dilshod', status: 'upcoming', price: 30000 },
  { id: 4, time: '14:00', client: 'Timur Xalilov', service: 'Soch Qisqartirish', barber: 'Rustam', status: 'upcoming', price: 50000 },
];

const screenWidth = Dimensions.get("window").width;

const AdminDashboard: React.FC<Props> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<'today' | 'analytics'>('analytics');
  const { logout } = useAuth();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return <View style={[styles.badge, styles.badgeSuccess]}><Text style={styles.badgeSuccessText}>Bajarildi</Text></View>;
      case 'ongoing': return <View style={[styles.badge, styles.badgeWarning]}><Text style={styles.badgeWarningText}>Jarayonda</Text></View>;
      case 'upcoming': return <View style={[styles.badge, styles.badgePrimary]}><Text style={styles.badgePrimaryText}>Kutilmoqda</Text></View>;
      default: return <View style={styles.badge}><Text style={styles.badgeText}>Noma'lum</Text></View>;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.headerTitle}>Admin Panel</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <LogOut color={colors.danger} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
              <Users color={colors.secondary} size={20} />
            </View>
            <Text style={styles.statLabel}>Mijozlar</Text>
            <Text style={styles.statValue}>12 ta</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
              <DollarSign color={colors.success} size={20} />
            </View>
            <Text style={styles.statLabel}>Daromad</Text>
            <Text style={styles.statValue}>580 K</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: 'rgba(139, 92, 246, 0.1)' }]}>
              <CalendarIcon color={colors.primary} size={20} />
            </View>
            <Text style={styles.statLabel}>Bo'sh</Text>
            <Text style={styles.statValue}>4 ta</Text>
          </View>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'analytics' && styles.tabActive]}
            onPress={() => setActiveTab('analytics')}
          >
            <Text style={[styles.tabText, activeTab === 'analytics' && styles.tabTextActive]}>Statistika (Chart)</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'today' && styles.tabActive]}
            onPress={() => setActiveTab('today')}
          >
            <Text style={[styles.tabText, activeTab === 'today' && styles.tabTextActive]}>Bugungi Navbatlar</Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'analytics' ? (
          <View style={styles.analyticsContainer}>
            <Text style={styles.chartTitle}>So'nggi 6 oylik daromad (ming so'm)</Text>
            <LineChart
              data={{
                labels: ["Iyun", "Iyul", "Avg", "Sen", "Okt", "Noy"],
                datasets: [
                  {
                    data: [2500, 3200, 4800, 4100, 5600, 6800]
                  }
                ]
              }}
              width={screenWidth - 30}
              height={220}
              yAxisLabel=""
              yAxisSuffix="k"
              chartConfig={{
                backgroundColor: colors.bgCard,
                backgroundGradientFrom: colors.bgCard,
                backgroundGradientTo: colors.bgCard,
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                style: {
                  borderRadius: 16
                },
                propsForDots: {
                  r: "6",
                  strokeWidth: "2",
                  stroke: colors.primaryHover
                }
              }}
              bezier
              style={{
                marginVertical: 8,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: colors.border
              }}
            />
            
            <View style={{ marginTop: 20 }}>
              <Text style={styles.chartTitle}>Ommabop Xizmatlar</Text>
              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Soch qisqartirish</Text>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, { width: '80%', backgroundColor: colors.primary }]} />
                </View>
                <Text style={styles.progressPct}>80%</Text>
              </View>
              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Soch va Soqol</Text>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, { width: '60%', backgroundColor: colors.secondary }]} />
                </View>
                <Text style={styles.progressPct}>60%</Text>
              </View>
              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Yuz tozalash</Text>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, { width: '30%', backgroundColor: colors.accent }]} />
                </View>
                <Text style={styles.progressPct}>30%</Text>
              </View>
            </View>

          </View>
        ) : (
          <View style={styles.listContainer}>
            {mockAppointments.map(app => (
              <View key={app.id} style={styles.appointmentCard}>
                <View style={styles.appointmentHeader}>
                  <View style={styles.timeContainer}>
                    <Clock color={colors.textMuted} size={16} />
                    <Text style={styles.timeText}>{app.time}</Text>
                  </View>
                  {getStatusBadge(app.status)}
                </View>
                
                <View style={styles.appointmentBody}>
                  <View>
                    <Text style={styles.clientName}>{app.client}</Text>
                    <Text style={styles.serviceDetails}>{app.service} • {app.barber}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end', flexDirection: 'row' }}>
                    <Text style={styles.priceText}>{app.price.toLocaleString()} so'm</Text>
                    <TouchableOpacity style={{ marginLeft: 10 }}>
                      <MoreVertical color={colors.textMuted} size={20} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1, 
    borderBottomColor: colors.border
  },
  logoutBtn: {
    padding: 5,
  },
  headerTitle: {
    color: colors.textMain,
    fontSize: 22,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  statCard: {
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    width: '31%',
    alignItems: 'center',
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statLabel: {
    color: colors.textMuted,
    fontSize: 12,
    marginBottom: 5,
  },
  statValue: {
    color: colors.textMain,
    fontSize: 18,
    fontWeight: 'bold',
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  tabText: {
    color: colors.textMuted,
    fontWeight: '600',
  },
  tabTextActive: {
    color: colors.primary,
  },
  analyticsContainer: {
    marginBottom: 20,
  },
  chartTitle: {
    color: colors.textMain,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  progressLabel: {
    color: colors.textMain,
    width: 120,
    fontSize: 13,
  },
  barBg: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 4,
    marginHorizontal: 10,
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressPct: {
    color: colors.textMuted,
    width: 35,
    textAlign: 'right',
    fontSize: 13,
  },
  listContainer: {},
  appointmentCard: {
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    marginBottom: 15,
  },
  appointmentHeader: {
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
  timeText: {
    color: colors.textMain,
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 5,
  },
  appointmentBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clientName: {
    color: colors.textMain,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  serviceDetails: {
    color: colors.textMuted,
    fontSize: 13,
  },
  priceText: {
    color: colors.accent,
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
  badgeWarning: { backgroundColor: 'rgba(245, 158, 11, 0.1)', borderColor: 'rgba(245, 158, 11, 0.3)' },
  badgeWarningText: { color: colors.accent, fontSize: 12, fontWeight: 'bold' },
  badgePrimary: { backgroundColor: 'rgba(139, 92, 246, 0.1)', borderColor: 'rgba(139, 92, 246, 0.3)' },
  badgePrimaryText: { color: colors.primary, fontSize: 12, fontWeight: 'bold' },
  badgeText: { color: colors.textMuted, fontSize: 12 },
});

export default AdminDashboard;
