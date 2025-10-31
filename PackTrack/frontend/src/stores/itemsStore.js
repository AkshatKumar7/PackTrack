import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

// Placeholder for authentication check. Replace with your actual logic.

export const useItemsStore = create((set, get) => ({
  items: [],
  isSignedIn: false,
  isLoading: false,

  setIsSignedIn: (isSignedIn) => set({ isSignedIn }),
  addItem: async (newItemText) => {
    const newItem = {
      id: Date.now(),
      name: newItemText,
      packed: false,
    };

    set((state) => ({ items: [...state.items, newItem] }));
    if (!get().isSignedIn) return;
    const data = {
      name: newItem.name,
      packed: newItem.packed,
    };
    try {
      const response = await axiosInstance.post(`${BACKEND_URL}/items`, { data });
      set((state) => ({
        items: state.items.map((item) =>
          item.id === newItem.id ? { ...item, id: response.data.id } : item
        ),
      }));
    } catch (error) {
      set((state) => ({
        items: state.items.filter((item) => item.id !== newItem.id),
      }));
      console.error("Failed to add item:", error);
    }
  },

  deleteItem: async (id) => {
    const previousItems = get().items;

    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
    if (!get().isSignedIn) return;
    try {
      await axiosInstance.delete(`${BACKEND_URL}/items/${id}`);
    } catch (error) {
      // Rollback on failure
      set({ items: previousItems });
      console.error("Failed to delete item:", error);
    }
  },

  toggleItem: async (id) => {
    const previousItems = get().items;

    // Optimistic toggle
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      ),
    }));
    if (!get().isSignedIn) return;
    try {
      await axiosInstance.put(`${BACKEND_URL}/items/${id}`, {
        packed: !previousItems.find((item) => item.id === id).packed,
      });
    } catch (error) {
      set({ items: previousItems });
      console.error("Failed to toggle item:", error);
    }
  },

  removeAllItems: async () => {
    const prevItems = get().items;
    set({ items: [] });
    if (!get().isSignedIn) return;
    try {
      await axiosInstance.delete(`${BACKEND_URL}/items`);
    } catch (err) {
      set({ items: prevItems });
    }
  },

  markAllAsComplete: async () => {
    const prevItems = get().items;
    const newItems = prevItems.map((item) => ({ ...item, packed: true }));
    set({ items: newItems });
    if (!get().isSignedIn) return;
    try {
      await axiosInstance.put(`${BACKEND_URL}/items`, { packed: true });
    } catch (err) {
      set({ items: prevItems });
    }
  },

  markAllAsIncomplete: async () => {
    const prevItems = get().items;
    const newItems = prevItems.map((item) => ({ ...item, packed: false }));
    set({ items: newItems });
    if (!get().isSignedIn) return;
    try {
      await axiosInstance.put(`${BACKEND_URL}/items`, { packed: false });
    } catch (err) {
      set({ items: prevItems });
    }
  },

  fetchAllItems: async () => {
    if (!get().isSignedIn) return;
    try {
      set({ isLoading: true }); 
      const response = await axiosInstance.get(`${BACKEND_URL}/items`);
      console.log("Fetching items from backend...");
      set({ items: response.data });
    } catch (error) {
      console.error("Failed to fetch items:", error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
