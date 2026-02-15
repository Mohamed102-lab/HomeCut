import { View, Text, TouchableOpacity } from "react-native";
import { styled } from "nativewind";
import { ChevronRight } from "lucide-react-native";
import { ReactNode } from "react";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

interface MenuItemProps {
    icon: ReactNode;
    label: string;
    badge?: number;
    onPress?: () => void;
}

export function MenuItem({ icon, label, badge, onPress }: MenuItemProps) {
    return (
        <StyledTouchableOpacity
            className="flex-row items-center py-4 border-b border-gray-100"
            onPress={onPress}
        >
            <StyledView className="mr-4">
                {icon}
            </StyledView>
            <StyledText className="flex-1 text-base font-medium text-text">
                {label}
            </StyledText>
            <StyledView className="flex-row items-center">
                {badge ? (
                    <StyledView className="bg-primary w-6 h-6 rounded-full items-center justify-center mr-2">
                        <StyledText className="text-white text-xs font-bold">{badge}</StyledText>
                    </StyledView>
                ) : null}
                <ChevronRight color="#9CA3AF" size={20} />
            </StyledView>
        </StyledTouchableOpacity>
    );
}
