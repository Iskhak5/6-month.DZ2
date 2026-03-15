import { create } from 'zustand';
import { getUsers } from "../services/userService";

export const useUserStore = create((set) => ({
    users: [],
    loading: false,
    error: null,

    fetchUsers: async () => {
        try {
            set({ loading: true })

            const data = await getUsers()

            set({
                users: data,
                loading: false
            })
        } catch (error) {
            set({
                error: "Error loading users",
                loading: false
            })
        }
    }
}))