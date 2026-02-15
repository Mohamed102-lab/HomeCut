import { View, Text, Dimensions, FlatList, TextInput } from "react-native";
import { styled } from "nativewind";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { useState, useEffect } from "react";
import * as Location from 'expo-location';
import { MOCK_BARBERS } from "@/data/mock";
import { BarberCard } from "@/components/BarberCard";
import { Search } from "lucide-react-native";
import { useRouter } from "expo-router";

const StyledView = styled(View);
const StyledText = styled(Text);

const { width, height } = Dimensions.get("window");

export default function HomeScreen() {
    const router = useRouter();
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);
        })();
    }, []);

    const initialRegion = {
        latitude: 33.5731,
        longitude: -7.5898,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    };

    return (
        <StyledView className="flex-1">
            {/* Search Bar - Absolute Overlay */}
            <StyledView className="absolute top-12 left-4 right-4 z-10">
                <StyledView className="bg-white rounded-xl shadow-md flex-row items-center px-4 py-3 border border-gray-100">
                    <Search color="#9CA3AF" size={20} className="mr-3" />
                    <TextInput
                        placeholder="Find a barber..."
                        className="flex-1 text-base text-text"
                        placeholderTextColor="#9CA3AF"
                    />
                </StyledView>
            </StyledView>

            <MapView
                className="flex-1 w-full h-full"
                // provider={PROVIDER_GOOGLE}  // Optional: requires API key configuration
                initialRegion={initialRegion}
                showsUserLocation={true}
            >
                {MOCK_BARBERS.map((barber) => (
                    <Marker
                        key={barber.id}
                        coordinate={barber.coordinate}
                        title={barber.name}
                        description={`${barber.rating} stars`}
                    >
                        <StyledView className="bg-primary px-2 py-1 rounded-lg border-2 border-white shadow-sm">
                            <StyledText className="text-white text-xs font-bold">{barber.price} MAD</StyledText>
                        </StyledView>
                    </Marker>
                ))}
            </MapView>

            {/* Barber List - Bottom Sheet Style */}
            <StyledView className="absolute bottom-0 left-0 right-0 h-1/3 bg-transparent p-4">
                <FlatList
                    data={MOCK_BARBERS}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <BarberCard
                            barber={item}
                            onPress={() => router.push(`/(client)/barber/${item.id}`)}
                        />
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            </StyledView>
        </StyledView>
    );
}
