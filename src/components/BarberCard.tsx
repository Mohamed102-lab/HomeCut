import { View, Text, Image, TouchableOpacity } from "react-native";
import { styled } from "nativewind";
import { Star, MapPin } from "lucide-react-native";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledTouchableOpacity = styled(TouchableOpacity);

interface BarberCardProps {
    barber: any;
    onPress: () => void;
}

export function BarberCard({ barber, onPress }: BarberCardProps) {
    return (
        <StyledTouchableOpacity
            className="bg-white rounded-xl p-4 shadow-sm mb-4 border border-gray-100 flex-row"
            onPress={onPress}
        >
            <StyledImage
                source={{ uri: barber.avatar }}
                className="w-20 h-20 rounded-xl mr-4 bg-gray-200"
            />
            <StyledView className="flex-1 justify-between py-1">
                <StyledView>
                    <StyledText className="text-lg font-bold text-text">{barber.name}</StyledText>
                    <StyledView className="flex-row items-center mt-1">
                        <Star size={14} color="#E09F3E" fill="#E09F3E" />
                        <StyledText className="text-sm font-bold ml-1">{barber.rating}</StyledText>
                        <StyledText className="text-xs text-gray-500 ml-1">({barber.reviews})</StyledText>
                    </StyledView>
                </StyledView>

                <StyledView className="flex-row items-center justify-between mt-2">
                    <StyledView className="flex-row items-center bg-gray-50 px-2 py-1 rounded-md">
                        <MapPin size={12} color="#6B7280" />
                        <StyledText className="text-xs text-gray-600 ml-1">{barber.distance} km</StyledText>
                    </StyledView>
                    <StyledText className="text-primary font-bold">{barber.price} MAD</StyledText>
                </StyledView>
            </StyledView>
        </StyledTouchableOpacity>
    );
}
