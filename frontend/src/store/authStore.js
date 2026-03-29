import { create } from 'zustand';

const useAuthStore = create((set) => ({
  role: null,
  language: 'en',
  userName: '',
  isLoggedIn: false,

  login: (role, language, userName) =>
    set({ role, language, userName, isLoggedIn: true }),
  logout: () =>
    set({ role: null, language: 'en', userName: '', isLoggedIn: false }),
  setLanguage: (language) => set({ language }),
}));

export default useAuthStore;