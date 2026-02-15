import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import { styled } from "nativewind";
import { useStore, Booking } from "@/store";
import { useRouter, Stack } from "expo-router";
import { ArrowLeft, MapPin, Clock, Calendar as CalendarIcon, Phone } from "lucide-react-native";
import { useState } from "react";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export default function BarberBookingsList() {
    const router = useRouter();
    const { bookings, updateBookingStatus } = useStore();
    const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');

    const filteredBookings = bookings.filter(b => {
        if (filter === 'all') return true;
        return b.status === filter;
    });

    const getStatusColor = (status: Booking['status']) => {
        switch (status) {
            case 'confirmed': return 'text-green-600 bg-green-100';
            case 'cancelled': return 'text-red-600 bg-red-100';
            case 'pending': return 'text-yellow-600 bg-yellow-100';
            default: return 'text-gray-600 bg-gray-100';
        }
    };

    const handleAction = (id: string, status: 'confirmed' | 'cancelled') => {
        Alert.alert(
            status === 'confirmed' ? "Accept Booking" : "Decline Booking",
            `Are you sure you want to ${status} this booking?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: status === 'confirmed' ? "Accept" : "Decline",
                    onPress: () => {
                        updateBookingStatus(id, status);
                    }
                }
            ]
        );
    };

    const renderItem = ({ item }: { item: Booking }) => (
        <StyledView className="bg-white p-4 rounded-xl mb-4 shadow-sm border border-gray-100">
            <StyledView className="flex-row justify-between items-start mb-3">
                <StyledView>
                    <StyledText className="font-bold text-lg text-text">{item.service}</StyledText>
                    <StyledText className="text-gray-500 font-medium">Client Name (Placeholder)</StyledText>
                </StyledView>
                <StyledView className={`px-3 py-1 rounded-full ${getStatusColor(item.status).split(' ')[1]}`}>
                    <StyledText className={`text-xs font-bold capitalize ${getStatusColor(item.status).split(' ')[0]}`}>
                        {item.status}
                    </StyledText>
                </StyledView>
            </StyledView>

            <StyledView className="flex-row items-center mb-2">
                <CalendarIcon size={14} color="#6B7280" />
                <StyledText className="text-gray-500 ml-2 text-sm">
                    {new Date(item.date).toLocaleDateString()}
                </StyledText>
                <Clock size={14} color="#6B7280" className="ml-4" />
                <StyledText className="text-gray-500 ml-2 text-sm">
                    {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </StyledText>
            </StyledView>

            <StyledView className="flex-row items-center mb-4">
                <MapPin size={14} color="#6B7280" />
                <StyledText className="text-gray-500 ml-2 text-sm flex-1" numberOfLines={1}>
                    {item.clientLocation.address || "Client Location"}
                </StyledText>
            </StyledView>

            <StyledView className="flex-row justify-between items-center border-t border-gray-100 pt-3">
                <StyledText className="text-primary font-bold text-lg">{item.price} MAD</StyledText>

                {item.status === 'pending' && (
                    <StyledView className="flex-row gap-2">
                        <StyledTouchableOpacity
                            className="bg-red-50 px-4 py-2 rounded-lg"
                            onPress={() => handleAction(item.id, 'cancelled')}
                        >
                            <StyledText className="text-red-600 font-bold text-xs">Decline</StyledText>
                        </StyledTouchableOpacity>
                        <StyledTouchableOpacity
                            className="bg-primary px-4 py-2 rounded-lg"
                            onPress={() => handleAction(item.id, 'confirmed')}
                        >
                            <StyledText className="text-white font-bold text-xs">Accept</StyledText>
                        </StyledTouchableOpacity>
                    </StyledView>
                )}
            </StyledView>
        </StyledView>
    );

    return (
        <StyledView className="flex-1 bg-gray-50">
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header */}
            <StyledView className="bg-white pt-12 pb-4 px-6 border-b border-gray-100 flex-row items-center">
                <StyledTouchableOpacity onPress={() => router.back()} className="mr-4">
                    <ArrowLeft size={24} color="#1F2937" />
                </StyledTouchableOpacity>
                <StyledText className="text-xl font-bold text-text">All Bookings</StyledText>
            </StyledView>

            {/* Filter Tabs */}
            <StyledView className="flex-row px-6 py-4 gap-2">
                {['all', 'pending', 'confirmed', 'cancelled'].map((f) => (
                    <StyledTouchableOpacity
                        key={f}
                        onPress={() => setFilter(f as any)}
                        className={`px-4 py-2 rounded-full border ${filter === f ? 'bg-primary border-primary' : 'bg-white border-gray-200'}`}
                    >
                        <StyledText className={`font-bold text-xs capitalize ${filter === f ? 'text-white' : 'text-gray-600'}`}>
                            {f}
                        </StyledText>
                    </StyledTouchableOpacity>
                ))}
            </StyledView>

            <FlatList
                data={filteredBookings}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={{ padding: 24, paddingTop: 0 }}
                ListEmptyComponent={
                    <StyledView className="items-center justify-center py-20">
                        <StyledText className="text-gray-400 font-medium">No bookings found</StyledText>
                    </StyledView>
                }
            />
        </StyledView>
    );
}
