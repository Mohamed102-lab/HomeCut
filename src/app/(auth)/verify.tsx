import { View, Text, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, TextInput } from "react-native";
import { useRouter, useLocalSearchParams, Stack } from "expo-router";
import { styled } from "nativewind";
import { Button } from "@/components/Button";
import { ArrowLeft, Scissors } from "lucide-react-native";
import { useState, useRef } from "react";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);

export default function VerifyScreen() {
    const router = useRouter();
    const { phone } = useLocalSearchParams();
    const [code, setCode] = useState(["", "", "", ""]);
    const inputRefs = useRef<Array<TextInput | null>>([]);

    const handleVerify = () => {
        // TODO: Verify code
        router.push("/(auth)/profile");
    };

    const handleCodeChange = (text: string, index: number) => {
        const newCode = [...code];
        newCode[index] = text;
        setCode(newCode);

        if (text.length === 1 && index < 3) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && code[index] === '' && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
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
                    <StyledView className="flex-1 items-end">
                        <StyledView className="bg-gray-100 px-3 py-1 rounded-full flex-row items-center">
                            {/* Globe Icon */}
                            <StyledText className="text-sm font-medium ml-1">English</StyledText>
                        </StyledView>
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
                    Enter the code
                </StyledText>
                <StyledText className="text-base text-gray-500 mb-8">
                    Sent to +212 {phone}
                </StyledText>

                <StyledView className="flex-row justify-between mb-8 px-4">
                    {code.map((digit, index) => (
                        <StyledTextInput
                            key={index}
                            ref={el => inputRefs.current[index] = el}
                            className="w-16 h-16 border border-gray-200 rounded-xl text-center text-2xl font-bold bg-white focus:border-primary"
                            maxLength={1}
                            keyboardType="number-pad"
                            value={digit}
                            onChangeText={(text) => handleCodeChange(text, index)}
                            onKeyPress={(e) => handleKeyPress(e, index)}
                        />
                    ))}
                </StyledView>

                <StyledView className="items-center mb-8">
                    <Button label="Resend code" variant="ghost" onPress={() => { }} />
                </StyledView>

                <StyledView className="flex-1 justify-end pb-10">
                    <Button
                        label="Verify"
                        size="lg"
                        onPress={handleVerify}
                        className="bg-gray-500" // Disabled state look from screenshot initially? Or active? using primary gray
                    />
                </StyledView>
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
    );
}
