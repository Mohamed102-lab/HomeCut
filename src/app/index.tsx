import { Redirect } from "expo-router";
import { useStore } from "@/store";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";

export default function Index() {
    const { userRole } = useStore();
    const [isReady, setIsReady] = useState(false);

    // hydration check (optional but good for zustand persist)
    useEffect(() => {
        useStore.persist.rehydrate();
        setIsReady(true);
    }, []);

    if (!isReady) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#1E3A34" />
            </View>
        );
    }

    if (userRole === 'client') {
        return <Redirect href="/(client)/home" />;
    }

    if (userRole === 'barber') {
        return <Redirect href="/(barber)/dashboard" />;
    }

    return <Redirect href="/onboarding" />;
}
