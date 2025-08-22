import { create } from 'zustand'

const useThemeStore = create((set) => ({
  theme: localStorage.getItem('bond-theme')||'coffee',
  setTheme: (theme) => {
    localStorage.setItem('bond-theme',theme);
    set({ theme})
  } 
}))


export default useThemeStore