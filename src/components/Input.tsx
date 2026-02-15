import { TextInput, TextInputProps, View, Text } from "react-native";
import { styled } from "nativewind";
import clsx from "clsx";

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
}

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);

export function Input({ label, error, className, ...props }: InputProps) {
    return (
        <StyledView className="w-full mb-4">
            {label && (
                <StyledText className="text-text font-medium mb-2 text-base">
                    {label}
                </StyledText>
            )}
            <StyledTextInput
                className={clsx(
                    "w-full bg-gray-100 rounded-xl px-4 py-4 text-base text-text border border-transparent focus:border-primary",
                    error && "border-red-500",
                    className
                )}
                placeholderTextColor="#9CA3AF"
                {...props}
            />
            {error && (
                <StyledText className="text-red-500 text-sm mt-1">
                    {error}
                </StyledText>
            )}
        </StyledView>
    );
}
