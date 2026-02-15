import { View, Text, TouchableOpacity, Alert, Dimensions } from "react-native";
import { styled } from "nativewind";
import { useStore, Booking } from "@/store";
import { Clock, MapPin, Check, X, Navigation, MoreVertical, List, LogOut } from "lucide-react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { Svg, Rect, Text as SvgText } from "react-native-svg";
import { useState } from "react";
import { useRouter } from "expo-router";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

const { width } = Dimensions.get('window');

export default function BarberDashboard() {
    const router = useRouter();
    const { bookings, updateBookingStatus } = useStore();
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const pendingBookings = bookings.filter(b => b.status === 'pending');

    // Casablance default region
    const initialRegion = {
        latitude: 33.5731,
        longitude: -7.5898,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    };

    const handleAction = (id: string, status: 'confirmed' | 'cancelled') => {
        updateBookingStatus(id, status);
        Alert.alert("Success", `Booking ${status}`);
        setSelectedBooking(null); // Close card
    };

    return (
        <StyledView className="flex-1">
            <MapView
                className="flex-1 w-full h-full"
                initialRegion={initialRegion}
                showsUserLocation={true}
                onPress={() => {
                    setSelectedBooking(null);
                    setIsMenuOpen(false);
                }}
            >
                {pendingBookings.map((booking) => (
                    <Marker
                        key={`${booking.id}-${booking.status}`} // Force re-render on status change
                        coordinate={booking.clientLocation}
                        tracksViewChanges={false} // Performance optimization
                        anchor={{ x: 0.5, y: 1 }} // Point the bottom center of the bubble to the coordinate
                        onPress={(e) => {
                            e.stopPropagation();
                            setSelectedBooking(booking);
                        }}
                    >
                        <StyledView className="items-center">
                            {/* The Bubble */}
                            <StyledView className="bg-primary px-4 py-2 rounded-2xl border-2 border-white shadow-lg flex-row items-center">
                                <StyledText className="text-white font-bold text-sm">
                                    {booking.price} MAD
                                </StyledText>
                            </StyledView>

                            {/* The Pointer (Triangle) */}
                            <StyledView
                                className="bg-primary w-3 h-3 border-r-2 border-b-2 border-white"
                                style={{
                                    transform: [{ rotate: '45deg' }],
                                    marginTop: -6, // Overlap slightly with the bubble
                                    zIndex: -1
                                }}
                            />
                        </StyledView>
                    </Marker>
                ))}
            </MapView>

            {/* Header Overlay */}
            <StyledView className="absolute top-12 left-6 right-6 flex-row justify-between items-center">
                <StyledView>
                    <StyledText className="text-3xl font-bold text-primary shadow-sm" style={{ textShadowColor: 'white', textShadowRadius: 10 }}>Dashboard</StyledText>
                    <StyledView className="bg-white/90 p-2 rounded-lg self-start mt-2 shadow-sm">
                        <StyledText className="font-bold text-gray-600">{pendingBookings.length} Active Requests</StyledText>
                    </StyledView>
                </StyledView>

                <StyledTouchableOpacity
                    className="bg-white p-3 rounded-full shadow-md"
                    onPress={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <MoreVertical size={24} color="#1E3A34" />
                </StyledTouchableOpacity>
            </StyledView>

            {/* Side Menu */}
            {isMenuOpen && (
                <StyledView className="absolute top-28 right-6 bg-white rounded-xl shadow-xl w-48 overflow-hidden z-50">
                    <StyledTouchableOpacity
                        className="flex-row items-center p-4 border-b border-gray-100 active:bg-gray-50"
                        onPress={() => {
                            setIsMenuOpen(false);
                            router.push('/(barber)/bookings');
                        }}
                    >
                        <List size={20} color="#374151" />
                        <StyledText className="ml-3 font-semibold text-gray-700">All Bookings</StyledText>
                    </StyledTouchableOpacity>
                    {/* Add more menu items here if needed */}
                </StyledView>
            )}

            {/* Bottom Booking Card */}
            {selectedBooking && (
                <StyledView className="absolute bottom-6 left-4 right-4 bg-white rounded-2xl p-5 shadow-xl border border-gray-100">
                    <StyledView className="flex-row justify-between items-start mb-2">
                        <StyledView>
                            <StyledText className="font-bold text-xl text-text">New Request</StyledText>
                            <StyledText className="text-gray-500 font-medium">{selectedBooking.service}</StyledText>
                        </StyledView>
                        <StyledText className="text-primary font-bold text-xl">{selectedBooking.price} MAD</StyledText>
                    </StyledView>

                    <StyledView className="flex-row items-center mb-2">
                        <MapPin size={16} color="#6B7280" />
                        <StyledText className="text-gray-500 ml-2 text-sm">
                            {selectedBooking.clientLocation.address || "Client Location"}
                        </StyledText>
                    </StyledView>

                    <StyledView className="flex-row items-center mb-6">
                        <Clock size={16} color="#6B7280" />
                        <StyledText className="text-gray-500 ml-2 text-sm">
                            {new Date(selectedBooking.date).toLocaleString()}
                        </StyledText>
                    </StyledView>

                    <StyledView className="flex-row gap-4">
                        <StyledTouchableOpacity
                            className="flex-1 bg-red-50 py-3 rounded-xl items-center flex-row justify-center border border-red-100"
                            onPress={() => handleAction(selectedBooking.id, 'cancelled')}
                        >
                            <X size={20} color="#991B1B" />
                            <StyledText className="text-red-700 font-bold ml-2">Decline</StyledText>
                        </StyledTouchableOpacity>

                        <StyledTouchableOpacity
                            className="flex-1 bg-primary py-3 rounded-xl items-center flex-row justify-center shadow-sm"
                            onPress={() => handleAction(selectedBooking.id, 'confirmed')}
                        >
                            <Check size={20} color="white" />
                            <StyledText className="text-white font-bold ml-2">Accept</StyledText>
                        </StyledTouchableOpacity>
                    </StyledView>
                </StyledView>
            )}
        </StyledView>
    );
}
