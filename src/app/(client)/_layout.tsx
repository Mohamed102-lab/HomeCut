import { Tabs } from "expo-router";
import { Home, Calendar, User } from "lucide-react-native";

export default function ClientLayout() {
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: "#1E3A34",
            tabBarInactiveTintColor: "#9CA3AF",
            tabBarStyle: { height: 60, paddingBottom: 10, paddingTop: 10 }
        }}>
            <Tabs.Screen
                name="home"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color }) => <Home color={color} size={24} />
                }}
            />
            <Tabs.Screen
                name="bookings"
                options={{
                    title: "Bookings",
                    tabBarIcon: ({ color }) => <Calendar color={color} size={24} />
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color }) => <User color={color} size={24} />
                }}
            />
        </Tabs>
    );
}
