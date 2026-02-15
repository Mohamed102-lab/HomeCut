import { View, Text, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from "react-native";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Scissors } from "lucide-react-native";
import { useState } from "react";

const StyledView = styled(View);
const StyledText = styled(Text);

export default function LoginScreen() {
    const router = useRouter();
    const [phoneNumber, setPhoneNumber] = useState("");

    const handleSendCode = () => {
        // TODO: Implement Firebase Auth
        router.push({ pathname: "/(auth)/verify", params: { phone: phoneNumber } });
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1 bg-white px-6 pt-20"
            >
                <StyledView className="items-center mb-10">
                    <StyledView className="w-16 h-16 bg-primary rounded-2xl items-center justify-center mb-4">
                        <Scissors color="white" size={32} />
                    </StyledView>
                    <StyledText className="text-3xl font-bold text-primary font-serif">
                        HomeCut
                    </StyledText>
                </StyledView>

                <StyledText className="text-2xl font-bold text-text mb-2 block">
                    What's your number?
                </StyledText>
                <StyledText className="text-base text-gray-500 mb-8">
                    We'll send you a verification code
                </StyledText>

                <StyledText className="text-base font-medium mb-2 text-text">
                    Phone number
                </StyledText>
                <StyledView className="flex-row gap-3 mb-6">
                    <StyledView className="bg-gray-100 rounded-xl px-4 py-4 justify-center">
                        <StyledText className="text-base font-medium">+212</StyledText>
                    </StyledView>
                    <StyledView className="flex-1">
                        <Input
                            placeholder="6 00 00 00 00"
                            keyboardType="phone-pad"
                            value={phoneNumber}
                            onChangeText={setPhoneNumber}
                            className="mb-0" // override default margin
                        />
                    </StyledView>
                </StyledView>

                <StyledView className="flex-1 justify-end pb-10">
                    <Button
                        label="Send Code"
                        size="lg"
                        onPress={handleSendCode}
                        disabled={phoneNumber.length < 9}
                    />
                </StyledView>
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
    );
}
