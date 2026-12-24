import { create } from "zustand";

const useStore = create((set) => ({
  count: 0,
  increment: (value) => set((state) => ({ count: state.count + value })),
  decrement: (value) => set((state) => ({ count: state.count - value })),
  fetch: async (url) => {
    const response = await fetch(url);
    return await response.json();
  },
}));

export default useStore;
