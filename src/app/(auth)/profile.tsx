import { View, Text, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from "react-native";
import { useRouter, Stack } from "expo-router";
import { styled } from "nativewind";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { ArrowLeft, Scissors } from "lucide-react-native";
import { useState } from "react";

const StyledView = styled(View);
const StyledText = styled(Text);

export default function ProfileScreen() {
    const router = useRouter();
    const [name, setName] = useState("");

    const handleContinue = () => {
        // TODO: Associate name with profile
        router.push("/role-selection");
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1 bg-white px-6 pt-12"
            >
                <Stack.Screen options={{ headerShown: false }} />

                <StyledView className="flex-row items-center mb-6">
                    <StyledView className="p-2 bg-gray-100 rounded-full" onTouchEnd={() => router.back()}>
                        <ArrowLeft color="black" size={24} />
                    </StyledView>
                </StyledView>

                <StyledView className="items-center mb-10">
                    <StyledView className="w-16 h-16 bg-primary rounded-2xl items-center justify-center mb-4">
                        <Scissors color="white" size={32} />
                    </StyledView>
                    <StyledText className="text-3xl font-bold text-primary font-serif">
                        HomeCut
                    </StyledText>
                </StyledView>

                <StyledText className="text-2xl font-bold text-text mb-2">
                    What should we call you?
                </StyledText>
                <StyledText className="text-base text-gray-500 mb-8">
                    A nickname works too — this is how barbers will see you.
                </StyledText>

                <StyledView className="mb-6">
                    <Input
                        label="Name or pseudo"
                        placeholder="karem"
                        value={name}
                        onChangeText={setName}
                    />
                </StyledView>

                <StyledView className="flex-1 justify-end pb-10">
                    <Button
                        label="Continue"
                        size="lg"
                        onPress={handleContinue}
                        disabled={name.length < 2}
                        className="bg-primary"
                    />
                </StyledView>
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
    );
}
