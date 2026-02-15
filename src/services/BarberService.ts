import { MOCK_BARBERS } from "@/data/mock";

export const BarberService = {
    getNearbyBarbers: async () => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return MOCK_BARBERS;
    },

    getBarberById: async (id: string) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return MOCK_BARBERS.find(b => b.id === id);
    }
};
