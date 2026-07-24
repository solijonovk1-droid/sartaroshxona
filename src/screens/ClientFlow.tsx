import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ArrowLeft, ChevronRight, CheckCircle2, Scissors, Clock, Calendar } from 'lucide-react-native';
import { colors } from '../theme';
import { services, barbers, generateTimeSlots, Service, Barber } from '../data/mockData';

type RootStackParamList = {
  Home: undefined;
  ClientFlow: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ClientFlow'>;
};

const ClientFlow: React.FC<Props> = ({ navigation }) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [timeSlots, setTimeSlots] = useState<{time: string, available: boolean}[]>([]);

  useEffect(() => {
    setTimeSlots(generateTimeSlots());
    setSelectedTime(null);
  }, [selectedDate, selectedBarber]);

  const handleBooking = () => {
    Alert.alert(
      "Muvaffaqiyatli!",
      `Sizning vaqtingiz band qilindi.\n\nSana: ${selectedDate} ${selectedTime}\nXizmat: ${selectedService?.name}\nSartarosh: ${selectedBarber?.name}`,
      [{ text: "OK", onPress: () => {
        setStep(1);
        setSelectedService(null);
        setSelectedBarber(null);
        setSelectedTime(null);
        navigation.navigate('MyBookings' as any);
      } }]
    );
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <View style={styles.stepHeader}>
        <Scissors color={colors.primary} size={24} />
        <Text style={styles.stepTitle}>Xizmatni tanlang</Text>
      </View>

      {services.map(service => (
        <TouchableOpacity 
          key={service.id}
          style={[
            styles.card, 
            selectedService?.id === service.id && styles.cardSelected
          ]}
          onPress={() => setSelectedService(service)}
        >
          <View style={styles.cardContent}>
            <Text style={styles.serviceName}>{service.name}</Text>
            <View style={styles.serviceMeta}>
              <Clock color={colors.textMuted} size={14} />
              <Text style={styles.serviceDuration}>{service.duration} daq.</Text>
              <Text style={styles.servicePrice}>{service.price.toLocaleString()} so'm</Text>
            </View>
          </View>
          {selectedService?.id === service.id ? 
            <CheckCircle2 color={colors.primary} size={24} /> : 
            <ChevronRight color={colors.textMuted} size={24} />
          }
        </TouchableOpacity>
      ))}

      <TouchableOpacity 
        style={[styles.btn, !selectedService && styles.btnDisabled]}
        disabled={!selectedService}
        onPress={() => setStep(2)}
      >
        <Text style={styles.btnText}>Keyingisi</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Bosh mutaxassisni tanlang</Text>
      
      <View style={styles.grid}>
        {barbers.map(barber => (
          <TouchableOpacity 
            key={barber.id}
            style={[
              styles.barberCard,
              selectedBarber?.id === barber.id && styles.cardSelected
            ]}
            onPress={() => setSelectedBarber(barber)}
          >
            <View style={styles.avatarPlaceholder} />
            <Text style={styles.barberName}>{barber.name}</Text>
            <Text style={styles.barberSpec}>{barber.specialty}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.flexBetween}>
        <TouchableOpacity style={styles.btnOutline} onPress={() => setStep(1)}>
          <Text style={styles.btnOutlineText}>Ortga</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.btn, !selectedBarber && styles.btnDisabled, { flex: 1, marginLeft: 10 }]}
          disabled={!selectedBarber}
          onPress={() => setStep(3)}
        >
          <Text style={styles.btnText}>Keyingisi</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <View style={styles.stepHeader}>
        <Calendar color={colors.primary} size={24} />
        <Text style={styles.stepTitle}>Vaqtni tanlang</Text>
      </View>

      <View style={styles.timeGrid}>
        {timeSlots.map(slot => (
          <TouchableOpacity 
            key={slot.time}
            style={[
              styles.timeSlot,
              !slot.available && styles.timeSlotDisabled,
              selectedTime === slot.time && styles.timeSlotSelected
            ]}
            disabled={!slot.available}
            onPress={() => setSelectedTime(slot.time)}
          >
            <Text style={[
              styles.timeSlotText,
              selectedTime === slot.time && styles.timeSlotTextSelected,
              !slot.available && styles.timeSlotTextDisabled
            ]}>{slot.time}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Xarid Ma'lumotlari:</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Xizmat:</Text>
          <Text style={styles.summaryValue}>{selectedService?.name}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Sartarosh:</Text>
          <Text style={styles.summaryValue}>{selectedBarber?.name}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Vaqt:</Text>
          <Text style={[styles.summaryValue, { color: colors.primary }]}>{selectedDate} | {selectedTime || '...'}</Text>
        </View>
        <View style={[styles.summaryRow, styles.summaryTotalRow]}>
          <Text style={styles.summaryTotalLabel}>Jami:</Text>
          <Text style={styles.summaryTotalValue}>{selectedService?.price.toLocaleString()} so'm</Text>
        </View>
      </View>

      <View style={styles.flexBetween}>
        <TouchableOpacity style={styles.btnOutline} onPress={() => setStep(2)}>
          <Text style={styles.btnOutlineText}>Ortga</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.btn, !selectedTime && styles.btnDisabled, { flex: 1, marginLeft: 10 }]}
          disabled={!selectedTime}
          onPress={handleBooking}
        >
          <Text style={styles.btnText}>Tasdiqlash</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft color={colors.textMain} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Band Qilish</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressLineBg}>
            <View style={[styles.progressLineFill, { width: `${(step - 1) * 50}%` }]} />
          </View>
          {[1, 2, 3].map(num => (
            <View 
              key={num} 
              style={[
                styles.progressDot,
                step >= num && styles.progressDotActive
              ]}
            >
              <Text style={[styles.progressDotText, step >= num && styles.progressDotTextActive]}>{num}</Text>
            </View>
          ))}
        </View>

        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        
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
  },
  backBtn: {
    padding: 5,
  },
  headerTitle: {
    color: colors.textMain,
    fontSize: 18,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 20,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
    position: 'relative',
  },
  progressLineBg: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.border,
    transform: [{ translateY: -1 }],
    zIndex: -1,
  },
  progressLineFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  progressDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.bgDark,
    borderWidth: 2,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressDotActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  progressDotText: {
    color: colors.textMuted,
    fontWeight: 'bold',
  },
  progressDotTextActive: {
    color: 'white',
  },
  stepContainer: {
    flex: 1,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepTitle: {
    color: colors.textMain,
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 10,
    marginBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.bgCard,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 15,
  },
  cardSelected: {
    borderColor: colors.primary,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
  },
  cardContent: {
    flex: 1,
  },
  serviceName: {
    color: colors.textMain,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  serviceMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceDuration: {
    color: colors.textMuted,
    fontSize: 14,
    marginLeft: 5,
    marginRight: 15,
  },
  servicePrice: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  barberCard: {
    width: '48%',
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.bgDark,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  barberName: {
    color: colors.textMain,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  barberSpec: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  timeSlot: {
    width: '30%',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  timeSlotDisabled: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderColor: 'transparent',
  },
  timeSlotSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryHover,
  },
  timeSlotText: {
    color: colors.textMain,
    fontWeight: '500',
  },
  timeSlotTextDisabled: {
    color: colors.textMuted,
  },
  timeSlotTextSelected: {
    color: 'white',
  },
  summaryCard: {
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryTitle: {
    color: colors.textMuted,
    fontSize: 14,
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    color: colors.textMuted,
  },
  summaryValue: {
    color: colors.textMain,
    fontWeight: '500',
  },
  summaryTotalRow: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  summaryTotalLabel: {
    color: colors.textMain,
    fontWeight: 'bold',
    fontSize: 16,
  },
  summaryTotalValue: {
    color: colors.accent,
    fontWeight: 'bold',
    fontSize: 18,
  },
  flexBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  btn: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
  },
  btnDisabled: {
    opacity: 0.5,
  },
  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  btnOutline: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    marginVertical: 10,
  },
  btnOutlineText: {
    color: colors.textMain,
    fontSize: 16,
  }
});

export default ClientFlow;
