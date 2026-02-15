import { View, Text, TouchableOpacity, Image } from "react-native";
import { styled } from "nativewind";
import { useRouter } from "expo-router";
import { useStore } from "@/store";
import { User, Scissors } from "lucide-react-native";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export default function RoleSelectionScreen() {
    const router = useRouter();
    const { setUserRole } = useStore();

    const handleSelectRole = (role: 'client' | 'barber') => {
        setUserRole(role);
        if (role === 'client') {
            router.replace('/(client)/home');
        } else {
            router.replace('/(barber)/dashboard');
        }
    };

    return (
        <StyledView className="flex-1 bg-white px-6 justify-center">
            <StyledView className="mb-10">
                <StyledText className="text-3xl font-bold text-primary text-center mb-2">Choose your mode</StyledText>
                <StyledText className="text-gray-500 text-center">How will you use HomeCut today?</StyledText>
            </StyledView>

            <StyledView className="space-y-6">
                <StyledTouchableOpacity
                    className="bg-gray-50 border-2 border-gray-100 rounded-2xl p-6 items-center active:border-primary active:bg-primary/5"
                    onPress={() => handleSelectRole('client')}
                >
                    <StyledView className="w-16 h-16 bg-primary/10 rounded-full items-center justify-center mb-4">
                        <User size={32} color="#1E3A34" />
                    </StyledView>
                    <StyledText className="text-xl font-bold text-primary mb-1">I am a Client</StyledText>
                    <StyledText className="text-gray-500 text-center text-sm">
                        Find barbers, book appointments, and get premium service at home.
                    </StyledText>
                </StyledTouchableOpacity>

                <StyledTouchableOpacity
                    className="bg-gray-50 border-2 border-gray-100 rounded-2xl p-6 items-center active:border-secondary active:bg-secondary/5"
                    onPress={() => handleSelectRole('barber')}
                >
                    <StyledView className="w-16 h-16 bg-secondary/10 rounded-full items-center justify-center mb-4">
                        <Scissors size={32} color="#E09F3E" />
                    </StyledView>
                    <StyledText className="text-xl font-bold text-primary mb-1">I am a Barber</StyledText>
                    <StyledText className="text-gray-500 text-center text-sm">
                        Manage your profile, accept bookings, and grow your business.
                    </StyledText>
                </StyledTouchableOpacity>
            </StyledView>
        </StyledView>
    );
}
