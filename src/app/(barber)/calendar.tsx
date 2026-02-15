import { View, Text } from "react-native";
import { styled } from "nativewind";

const StyledView = styled(View);
const StyledText = styled(Text);

export default function BarberCalendar() {
    return (
        <StyledView className="flex-1 justify-center items-center bg-white">
            <StyledText className="text-lg font-bold">Calendar View</StyledText>
            <StyledText className="text-gray-500">Coming soon</StyledText>
        </StyledView>
    );
}
