import { View, Text, ScrollView, Platform, Alert } from "react-native";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { styled } from "nativewind";
import { useState, useEffect } from "react";
import { BarberService } from "@/services/BarberService";
import { Button } from "@/components/Button";
import { ArrowLeft, Calendar as CalendarIcon, Clock, Check } from "lucide-react-native";
import DateTimePicker from '@react-native-community/datetimepicker';
import { useStore } from "@/store";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledScrollView = styled(ScrollView);

export default function BookingScreen() {
    const { barberId } = useLocalSearchParams();
    const router = useRouter();
    const [barber, setBarber] = useState<any>(null);
    const [selectedService, setSelectedService] = useState<string | null>(null);
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const addBooking = useStore((state) => state.addBooking);

    useEffect(() => {
        if (barberId) {
            BarberService.getBarberById(barberId as string).then(setBarber);
        }
    }, [barberId]);

    const handleBooking = () => {
        if (!selectedService || !barber) return;

        const newBooking = {
            id: Math.random().toString(36).substr(2, 9),
            barberId: barber.id,
            barberName: barber.name,
            service: selectedService,
            price: 50, // Simplified price logic
            date: date.toISOString(),
            status: 'pending' as const,
            clientLocation: {
                latitude: 33.5731 + (Math.random() * 0.01 - 0.005),
                longitude: -7.5898 + (Math.random() * 0.01 - 0.005),
                address: "Current Client Location"
            }
        };

        addBooking(newBooking);

        Alert.alert("Success", "Booking request sent!", [
            { text: "OK", onPress: () => router.replace("/(client)/bookings") }
        ]);
    };

    const onDateChange = (event: any, selectedDate?: Date) => {
        setShowDatePicker(false);
        if (selectedDate) {
            const newDate = new Date(date);
            newDate.setFullYear(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
            setDate(newDate);
        }
    };

    const onTimeChange = (event: any, selectedDate?: Date) => {
        setShowTimePicker(false);
        if (selectedDate) {
            const newDate = new Date(date);
            newDate.setHours(selectedDate.getHours(), selectedDate.getMinutes());
            setDate(newDate);
        }
    };

    if (!barber) return <StyledView className="flex-1 bg-white" />;

    return (
        <StyledView className="flex-1 bg-white">
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header */}
            <StyledView className="flex-row items-center pt-12 px-6 pb-4 border-b border-gray-100">
                <StyledView className="p-2 bg-gray-100 rounded-full" onTouchEnd={() => router.back()}>
                    <ArrowLeft color="black" size={24} />
                </StyledView>
                <StyledText className="text-xl font-bold ml-4 text-text">Book Appointment</StyledText>
            </StyledView>

            <StyledScrollView className="flex-1 px-6 pt-6">

                <StyledText className="text-lg font-bold text-primary mb-4">Select Service</StyledText>
                <StyledView className="mb-8">
                    {["Haircut", "Beard Trim", "Hot Towel Shave", "Full Package"].map((service, i) => (
                        <StyledView
                            key={i}
                            className={`flex-row justify-between items-center p-4 rounded-xl mb-3 border ${selectedService === service ? 'border-primary bg-primary/5' : 'border-gray-200'}`}
                            onTouchEnd={() => setSelectedService(service)}
                        >
                            <StyledView className="flex-row items-center">
                                <StyledView className={`w-5 h-5 rounded-full border-2 mr-3 justify-center items-center ${selectedService === service ? 'border-primary' : 'border-gray-300'}`}>
                                    {selectedService === service && <StyledView className="w-2.5 h-2.5 rounded-full bg-primary" />}
                                </StyledView>
                                <StyledText className={`font-medium ${selectedService === service ? 'text-primary' : 'text-text'}`}>{service}</StyledText>
                            </StyledView>
                            <StyledText className="font-bold text-text">{50 + i * 20} MAD</StyledText>
                        </StyledView>
                    ))}
                </StyledView>

                <StyledText className="text-lg font-bold text-primary mb-4">Date & Time</StyledText>

                <StyledView className="flex-row gap-4 mb-8">
                    <StyledView className="flex-1 bg-gray-50 p-4 rounded-xl border border-gray-200" onTouchEnd={() => setShowDatePicker(true)}>
                        <StyledText className="text-gray-500 text-xs mb-1">Date</StyledText>
                        <StyledView className="flex-row items-center">
                            <CalendarIcon size={18} color="#1E3A34" className="mr-2" />
                            <StyledText className="font-bold text-text">{date.toLocaleDateString()}</StyledText>
                        </StyledView>
                    </StyledView>

                    <StyledView className="flex-1 bg-gray-50 p-4 rounded-xl border border-gray-200" onTouchEnd={() => setShowTimePicker(true)}>
                        <StyledText className="text-gray-500 text-xs mb-1">Time</StyledText>
                        <StyledView className="flex-row items-center">
                            <Clock size={18} color="#1E3A34" className="mr-2" />
                            <StyledText className="font-bold text-text">
                                {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </StyledText>
                        </StyledView>
                    </StyledView>
                </StyledView>

                {showDatePicker && (
                    <DateTimePicker value={date} mode="date" onChange={onDateChange} minimumDate={new Date()} />
                )}

                {showTimePicker && (
                    <DateTimePicker value={date} mode="time" onChange={onTimeChange} />
                )}

            </StyledScrollView>

            <StyledView className="p-6 border-t border-gray-100">
                <Button
                    label="Confirm Booking"
                    size="lg"
                    onPress={handleBooking}
                    disabled={!selectedService}
                />
            </StyledView>
        </StyledView>
    );
}
