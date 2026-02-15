import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Booking {
    id: string;
    barberId: string;
    barberName: string;
    service: string;
    price: number;
    date: string; // ISO string
    status: 'pending' | 'confirmed' | 'cancelled';
    clientLocation: {
        latitude: number;
        longitude: number;
        address?: string;
    };
}

export type UserRole = 'client' | 'barber' | null;

interface AppState {
    bookings: Booking[];
    addBooking: (booking: Booking) => void;
    updateBookingStatus: (id: string, status: Booking['status']) => void;

    // User State
    userRole: UserRole;
    setUserRole: (role: UserRole) => void;
    logout: () => void;

    // Debug
    resetStore: () => void;
}

const INITIAL_BOOKINGS: Booking[] = [
    {
        id: '1',
        barberId: '1',
        barberName: 'Karim B.',
        service: 'Haircut & Beard',
        price: 70,
        date: new Date(Date.now() + 86400000).toISOString(),
        status: 'confirmed',
        clientLocation: {
            latitude: 33.5731,
            longitude: -7.5898,
            address: "Maarif, Casablanca"
        }
    },
    {
        id: '2',
        barberId: '2',
        barberName: 'Omar T.',
        service: 'Hot Towel Shave',
        price: 60,
        date: new Date(Date.now() - 86400000).toISOString(),
        status: 'confirmed',
        clientLocation: {
            latitude: 33.5831,
            longitude: -7.6098,
            address: "Anfa, Casablanca"
        }
    },
    {
        id: '3',
        barberId: '3',
        barberName: 'Client Ahmed',
        service: 'Beard Trim',
        price: 40,
        date: new Date(Date.now() + 3600000).toISOString(),
        status: 'pending',
        clientLocation: {
            latitude: 33.5700,
            longitude: -7.6000,
            address: "Gauthier, Casablanca"
        }
    },
    {
        id: '4',
        barberId: '3',
        barberName: 'Client Sarah',
        service: 'Full Package',
        price: 150,
        date: new Date(Date.now() + 7200000).toISOString(),
        status: 'pending',
        clientLocation: {
            latitude: 33.5900,
            longitude: -7.6200,
            address: "Racine, Casablanca"
        }
    },
    {
        id: '5',
        barberId: '3',
        barberName: 'Client Youssef',
        service: 'Kids Haircut',
        price: 40,
        date: new Date(Date.now() + 5000000).toISOString(),
        status: 'pending',
        clientLocation: {
            latitude: 33.5600,
            longitude: -7.5800,
            address: "2 Mars, Casablanca"
        }
    },
    {
        id: '6',
        barberId: '3',
        barberName: 'Client Mehdi',
        service: 'Haircut',
        price: 50,
        date: new Date(Date.now() - 10000000).toISOString(),
        status: 'cancelled',
        clientLocation: {
            latitude: 33.5500,
            longitude: -7.5700,
            address: "California, Casablanca"
        }
    }
];

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            bookings: INITIAL_BOOKINGS,
            addBooking: (booking) => set((state) => ({ bookings: [booking, ...state.bookings] })),
            updateBookingStatus: (id, status) => set((state) => ({
                bookings: state.bookings.map(b => b.id === id ? { ...b, status } : b)
            })),

            userRole: null,
            setUserRole: (role) => set({ userRole: role }),
            logout: () => set({ userRole: null }),

            resetStore: () => set({ bookings: INITIAL_BOOKINGS, userRole: null })
        }),
        {
            name: 'hajjam-storage',
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({ userRole: state.userRole, bookings: state.bookings }),
        }
    )
);
