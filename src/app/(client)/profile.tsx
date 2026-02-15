import { View, Text, Image, ScrollView } from "react-native";
import { styled } from "nativewind";
import { ArrowLeft, User, Calendar, Heart, Bell, Shield, Settings } from "lucide-react-native";
import { useRouter } from "expo-router";
import { MenuItem } from "@/components/MenuItem";
import { useStore } from "@/store";
import { Alert } from "react-native";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledScrollView = styled(ScrollView);

export default function ProfileScreen() {
    const router = useRouter();
    const { setUserRole } = useStore();

    const handleSwitchToBarber = () => {
        Alert.alert(
            "Switch to Barber Mode",
            "Are you sure you want to switch to the Barber interface?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Switch",
                    onPress: () => {
                        setUserRole('barber');
                        router.replace('/(barber)/dashboard');
                    }
                }
            ]
        );
    };

    return (
        <StyledScrollView className="flex-1 bg-white">
            {/* Header */}
            <StyledView className="bg-primary pt-12 pb-8 px-6">
                <StyledView className="flex-row items-center mb-6">
                    <StyledView className="p-2 bg-[#2C5248] rounded-full" onTouchEnd={() => router.back()}>
                        <ArrowLeft color="white" size={24} />
                    </StyledView>
                    <StyledText className="text-white text-xl font-bold ml-4">Profile</StyledText>
                </StyledView>

                <StyledView className="flex-row items-center mb-8">
                    <StyledView className="w-16 h-16 bg-[#E09F3E] rounded-2xl items-center justify-center mr-4">
                        <StyledText className="text-3xl font-bold text-primary">K</StyledText>
                    </StyledView>
                    <StyledView>
                        <StyledText className="text-2xl font-bold text-white">Karim</StyledText>
                        <StyledText className="text-[#8FA8A1]">+213 6 00 00 00 00</StyledText>
                    </StyledView>
                </StyledView>
            </StyledView>

            {/* Stats Cards - Overlapping */}
            <StyledView className="flex-row justify-between px-6 -mt-8 mb-6">
                {[
                    { label: "Bookings", value: "2" },
                    { label: "Favorites", value: "3" },
                    { label: "Rating", value: "4.8", color: "text-[#E09F3E]" }
                ].map((stat, i) => (
                    <StyledView key={i} className="bg-white p-4 rounded-xl shadow-sm w-[30%] items-center h-24 justify-center">
                        <StyledText className={`text-2xl font-bold mb-1 ${stat.color || "text-primary"}`}>
                            {stat.value}
                        </StyledText>
                        <StyledText className="text-gray-500 text-xs text-center">{stat.label}</StyledText>
                    </StyledView>
                ))}
            </StyledView>

            {/* Recent Bookings */}
            <StyledView className="px-6 mb-6">
                <StyledText className="text-lg font-bold text-text mb-4">Recent Bookings</StyledText>
                {/* Mock Booking Cards */}
                <StyledView className="bg-white border border-gray-100 rounded-xl p-4 flex-row items-center shadow-sm mb-3">
                    <StyledView className="w-12 h-12 bg-gray-200 rounded-xl mr-3" />
                    <StyledView className="flex-1">
                        <StyledText className="font-bold text-text">Fade - Karim B.</StyledText>
                        <StyledText className="text-gray-500 text-xs">Feb 15, 2026 at 10:00 AM</StyledText>
                    </StyledView>
                    <StyledView className="bg-blue-100 px-3 py-1 rounded-full">
                        <StyledText className="text-blue-700 text-xs font-medium">upcoming</StyledText>
                    </StyledView>
                </StyledView>

                <StyledView className="bg-white border border-gray-100 rounded-xl p-4 flex-row items-center shadow-sm">
                    <StyledView className="w-12 h-12 bg-gray-200 rounded-xl mr-3" />
                    <StyledView className="flex-1">
                        <StyledText className="font-bold text-text">Hot Towel Shave - Omar T.</StyledText>
                        <StyledText className="text-gray-500 text-xs">Feb 8, 2026 at 2:30 PM</StyledText>
                    </StyledView>
                    <StyledView className="bg-[#E09F3E]/20 px-3 py-1 rounded-full">
                        <StyledText className="text-[#E09F3E] text-xs font-medium">completed</StyledText>
                    </StyledView>
                </StyledView>
            </StyledView>

            {/* Menu Options */}
            <StyledView className="px-6 pb-20">
                <MenuItem icon={<Calendar color="#4B5563" size={24} />} label="My Bookings" badge={2} />
                <MenuItem icon={<Heart color="#4B5563" size={24} />} label="Favorites" badge={3} />
                <MenuItem icon={<Bell color="#4B5563" size={24} />} label="Notifications" />
                <MenuItem icon={<Shield color="#4B5563" size={24} />} label="Privacy & Security" />
                <MenuItem icon={<Settings color="#4B5563" size={24} />} label="Settings" />

                <StyledView className="mt-8 border-t border-gray-100 pt-6">
                    <StyledText className="text-gray-500 mb-4 text-sm font-medium">Developer Options</StyledText>
                    <MenuItem
                        icon={<User color="#E09F3E" size={24} />}
                        label="Switch to Barber Mode"
                        onPress={handleSwitchToBarber}
                    />
                </StyledView>
            </StyledView>
        </StyledScrollView>
    );
}
