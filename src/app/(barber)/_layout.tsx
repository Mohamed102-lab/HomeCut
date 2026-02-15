import { Tabs } from "expo-router";
import { Home, Calendar, User, List } from "lucide-react-native";

export default function BarberLayout() {
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: "#E09F3E", // Secondary color for Barber
            tabBarInactiveTintColor: "#9CA3AF",
            tabBarStyle: { height: 60, paddingBottom: 10, paddingTop: 10 }
        }}>
            <Tabs.Screen
                name="dashboard"
                options={{
                    title: "Dashboard",
                    tabBarIcon: ({ color }) => <Home color={color} size={24} />
                }}
            />
            <Tabs.Screen
                name="bookings"
                options={{
                    title: "Bookings",
                    tabBarIcon: ({ color }) => <List color={color} size={24} />
                }}
            />
            <Tabs.Screen
                name="calendar"
                options={{
                    title: "Calendar",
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
