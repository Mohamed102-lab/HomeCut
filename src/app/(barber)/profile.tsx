import { View, Text, TouchableOpacity, Alert } from "react-native";
import { styled } from "nativewind";
import { useStore } from "@/store";
import { useRouter } from "expo-router";
import { LogOut, User } from "lucide-react-native";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export default function BarberProfile() {
    const { setUserRole, logout } = useStore();
    const router = useRouter();

    const handleLogout = () => {
        Alert.alert("Logout", "Are you sure you want to logout?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Logout",
                onPress: () => {
                    logout();
                    router.replace('/(auth)/login');
                }
            }
        ]);
    };

    const handleSwitchToClient = () => {
        Alert.alert("Switch Mode", "Switch to Client mode?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Switch",
                onPress: () => {
                    setUserRole('client');
                    router.replace('/(client)/home');
                }
            }
        ]);
    };

    return (
        <StyledView className="flex-1 bg-white pt-12 px-6">
            <StyledText className="text-2xl font-bold text-primary mb-8">Barber Profile</StyledText>

            <StyledView className="items-center mb-8">
                <StyledView className="w-20 h-20 bg-gray-200 rounded-full items-center justify-center mb-4">
                    <User size={40} color="#4B5563" />
                </StyledView>
                <StyledText className="text-xl font-bold">My Barber Shop</StyledText>
                <StyledText className="text-gray-500">Professional Hacker</StyledText>
            </StyledView>

            <StyledView className="space-y-4">
                <StyledTouchableOpacity
                    className="bg-gray-50 p-4 rounded-xl flex-row items-center justify-between"
                    onPress={handleSwitchToClient}
                >
                    <StyledText className="font-bold text-text">Switch to Client Mode</StyledText>
                </StyledTouchableOpacity>

                <StyledTouchableOpacity
                    className="bg-gray-50 p-4 rounded-xl flex-row items-center justify-between mt-4"
                    onPress={() => {
                        Alert.alert("Reset Data", "Restore mock data?", [
                            { text: "Cancel", style: "cancel" },
                            {
                                text: "Reset", onPress: () => {
                                    const { resetStore } = useStore.getState();
                                    resetStore();
                                    Alert.alert("Done", "Data reset. App will reload.");
                                }
                            }
                        ]);
                    }}
                >
                    <StyledText className="font-bold text-text">Reset / Seed Data</StyledText>
                </StyledTouchableOpacity>

                <StyledTouchableOpacity
                    className="bg-red-50 p-4 rounded-xl flex-row items-center justify-center mt-8"
                    onPress={handleLogout}
                >
                    <LogOut size={20} color="#DC2626" />
                    <StyledText className="font-bold text-red-600 ml-2">Logout</StyledText>
                </StyledTouchableOpacity>
            </StyledView>
        </StyledView>
    );
}
