import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";
import { styled } from "nativewind";
import { useStore } from "@/store";
import { Calendar, Clock, MapPin } from "lucide-react-native";
import { useRouter } from "expo-router";

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);

export default function BookingsScreen() {
    const bookings = useStore((state) => state.bookings);
    const router = useRouter();

    const renderItem = ({ item }: { item: any }) => (
        <StyledView className="bg-white rounded-xl p-4 mb-4 border border-gray-100 shadow-sm flex-row">
            <StyledView className="w-16 h-16 bg-gray-200 rounded-xl mr-4" />
            <StyledView className="flex-1">
                <StyledView className="flex-row justify-between items-start mb-2">
                    <StyledView>
                        <StyledText className="font-bold text-lg text-text">{item.service}</StyledText>
                        <StyledText className="text-gray-500 text-sm">{item.barberName}</StyledText>
                    </StyledView>
                    <StyledView className={`px-2 py-1 rounded-full ${item.status === 'confirmed' ? 'bg-green-100' :
                            item.status === 'pending' ? 'bg-yellow-100' : 'bg-red-100'
                        }`}>
                        <StyledText className={`text-xs font-bold ${item.status === 'confirmed' ? 'text-green-700' :
                                item.status === 'pending' ? 'text-yellow-700' : 'text-red-700'
                            }`}>
                            {item.status.toUpperCase()}
                        </StyledText>
                    </StyledView>
                </StyledView>

                <StyledView className="flex-row items-center mt-1 space-x-4">
                    <StyledView className="flex-row items-center mr-4">
                        <Calendar size={14} color="#6B7280" />
                        <StyledText className="text-xs text-gray-500 ml-1">
                            {new Date(item.date).toLocaleDateString()}
                        </StyledText>
                    </StyledView>
                    <StyledView className="flex-row items-center">
                        <Clock size={14} color="#6B7280" />
                        <StyledText className="text-xs text-gray-500 ml-1">
                            {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </StyledText>
                    </StyledView>
                </StyledView>
            </StyledView>
        </StyledView>
    );

    return (
        <StyledView className="flex-1 bg-gray-50 px-6 pt-12">
            <StyledText className="text-2xl font-bold text-primary mb-6">My Bookings</StyledText>

            {bookings.length === 0 ? (
                <StyledView className="flex-1 justify-center items-center opacity-50">
                    <Calendar size={64} color="#1E3A34" />
                    <StyledText className="text-lg text-gray-500 mt-4">No bookings yet</StyledText>
                </StyledView>
            ) : (
                <FlatList
                    data={bookings}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </StyledView>
    );
}
