export interface Service {
  id: string;
  name: string;
  duration: number; // in minutes
  price: number;
}

export interface Barber {
  id: string;
  name: string;
  avatar: string;
  specialty: string;
}

export const services: Service[] = [
  { id: 's1', name: 'Soch Qisqartirish', duration: 30, price: 50000 },
  { id: 's2', name: 'Soqol Olish', duration: 20, price: 30000 },
  { id: 's3', name: 'Soch va Soqol', duration: 45, price: 70000 },
  { id: 's4', name: 'Yuzni Tozalash', duration: 20, price: 40000 },
];

export const barbers: Barber[] = [
  { 
    id: 'b1', 
    name: 'Aziz', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aziz',
    specialty: 'Klassik Soch Turmaklari'
  },
  { 
    id: 'b2', 
    name: 'Dilshod', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dilshod',
    specialty: 'Zamonaviy Uslublar'
  },
  { 
    id: 'b3', 
    name: 'Rustam', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rustam',
    specialty: 'Soqol Dizayni'
  },
];

export const generateTimeSlots = () => {
  const slots: {time: string, available: boolean}[] = [];
  const startHour = 9; // 9 AM
  const endHour = 19; // 7 PM
  
  for (let h = startHour; h < endHour; h++) {
    slots.push({
      time: `${h.toString().padStart(2, '0')}:00`,
      available: Math.random() > 0.3
    });
    slots.push({
      time: `${h.toString().padStart(2, '0')}:30`,
      available: Math.random() > 0.3
    });
  }
  
  return slots;
};
