import { View, Text, Image, ScrollView, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { styled } from "nativewind";
import { useEffect, useState } from "react";
import { BarberService } from "@/services/BarberService";
import { Button } from "@/components/Button";
import { Star, MapPin, ArrowLeft, Heart, Share2 } from "lucide-react-native";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledScrollView = styled(ScrollView);

export default function BarberDetailsScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [barber, setBarber] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            BarberService.getBarberById(id as string).then(data => {
                setBarber(data);
                setLoading(false);
            });
        }
    }, [id]);

    if (loading) {
        return (
            <StyledView className="flex-1 justify-center items-center bg-white">
                <ActivityIndicator size="large" color="#1E3A34" />
            </StyledView>
        );
    }

    if (!barber) {
        return (
            <StyledView className="flex-1 justify-center items-center">
                <StyledText>Barber not found</StyledText>
            </StyledView>
        );
    }

    return (
        <StyledView className="flex-1 bg-white">
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header Image */}
            <StyledView className="h-64 bg-gray-200 w-full relative">
                <Image
                    source={{ uri: "https://images.unsplash.com/photo-1503951914875-452162b7f304?auto=format&fit=crop&q=80" }}
                    className="w-full h-full"
                    resizeMode="cover"
                />
                {/* Navbar overlay */}
                <StyledView className="absolute top-12 left-4 right-4 flex-row justify-between">
                    <StyledView className="bg-white/90 p-2 rounded-full" onTouchEnd={() => router.back()}>
                        <ArrowLeft size={24} color="black" />
                    </StyledView>
                    <StyledView className="flex-row gap-2">
                        <StyledView className="bg-white/90 p-2 rounded-full">
                            <Share2 size={24} color="black" />
                        </StyledView>
                        <StyledView className="bg-white/90 p-2 rounded-full">
                            <Heart size={24} color="black" />
                        </StyledView>
                    </StyledView>
                </StyledView>
            </StyledView>

            <StyledScrollView className="flex-1 -mt-6 bg-white rounded-t-3xl px-6 pt-8">
                {/* Key Info */}
                <StyledView className="flex-row justify-between items-start mb-6">
                    <StyledView className="flex-1">
                        <StyledText className="text-3xl font-bold text-primary mb-1">{barber.name}</StyledText>
                        <StyledView className="flex-row items-center mb-2">
                            <MapPin size={14} color="#6B7280" />
                            <StyledText className="text-gray-500 ml-1">Casablanca, Morocco • {barber.distance} km</StyledText>
                        </StyledView>
                        <StyledView className="flex-row items-center">
                            <Star size={16} color="#E09F3E" fill="#E09F3E" />
                            <StyledText className="font-bold text-lg ml-1">{barber.rating}</StyledText>
                            <StyledText className="text-gray-500 ml-1">({barber.reviews} reviews)</StyledText>
                        </StyledView>
                    </StyledView>
                    <StyledImage source={{ uri: barber.avatar }} className="w-16 h-16 rounded-2xl bg-gray-200" />
                </StyledView>

                {/* Services */}
                <StyledText className="text-xl font-bold text-primary mb-4">Services</StyledText>
                <StyledView className="mb-24">
                    {["Haircut", "Beard Trim", "Hot Towel Shave", "Full Package"].map((service, i) => (
                        <StyledView key={i} className="flex-row justify-between items-center py-4 border-b border-gray-100">
                            <StyledView>
                                <StyledText className="text-base font-medium text-text">{service}</StyledText>
                                <StyledText className="text-gray-400 text-sm">30 - 45 min</StyledText>
                            </StyledView>
                            <StyledText className="text-primary font-bold">{50 + i * 20} MAD</StyledText>
                        </StyledView>
                    ))}
                </StyledView>
            </StyledScrollView>

            {/* Floating Book Button */}
            <StyledView className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100">
                <Button label="Book Appointment" size="lg" onPress={() => { }} />
            </StyledView>
        </StyledView>
    );
}
