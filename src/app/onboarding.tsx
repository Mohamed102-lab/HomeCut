import { View, Text, ImageBackground } from "react-native";
import { useRouter, Stack } from "expo-router";
import { styled } from "nativewind";
import { Button } from "@/components/Button";
import { Scissors, MapPin } from "lucide-react-native";

const StyledView = styled(View);
const StyledText = styled(Text);

export default function OnboardingScreen() {
    const router = useRouter();

    const handleNext = () => {
        router.replace("/(auth)/login");
    };

    return (
        <StyledView className="flex-1 bg-primary">
            <Stack.Screen options={{ headerShown: false }} />

            {/* Upper part with logo */}
            <StyledView className="flex-1 items-center justify-center pt-20">
                <Scissors color="#E09F3E" size={64} className="mb-4" />
                <StyledText className="text-4xl font-bold text-white font-serif mb-2">
                    HomeCut
                </StyledText>
                <StyledText className="text-gray-300 tracking-widest text-xs">
                    YOUR BARBER, ANYWHERE.
                </StyledText>
            </StyledView>

            {/* Bottom Card */}
            <StyledView className="bg-primary px-6 pb-12 pt-10 rounded-t-[40px] shadow-2xl items-center">
                <StyledView className="w-16 h-16 bg-[#2C5248] rounded-2xl items-center justify-center mb-6">
                    <MapPin color="#E09F3E" size={32} />
                </StyledView>

                <StyledText className="text-2xl font-bold text-white mb-4 text-center">
                    Find barbers near you
                </StyledText>
                <StyledText className="text-gray-300 text-center mb-10 leading-6 px-4">
                    Discover top-rated barbers and hair stylists in your neighborhood, ready to give you the perfect look.
                </StyledText>

                {/* Dots indicator */}
                <StyledView className="flex-row gap-2 mb-10">
                    <StyledView className="w-8 h-2 bg-[#E09F3E] rounded-full" />
                    <StyledView className="w-2 h-2 bg-gray-500 rounded-full" />
                    <StyledView className="w-2 h-2 bg-gray-500 rounded-full" />
                </StyledView>

                <Button
                    label="Next"
                    onPress={handleNext}
                    size="lg"
                    className="mb-4"
                />

                <StyledText className="text-[#8FA8A1] font-medium" onPress={handleNext}>
                    Skip
                </StyledText>
            </StyledView>
        </StyledView>
    );
}
