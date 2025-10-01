// utils/fonts.js
import { useFonts } from "expo-font";

export const useAppFonts = () => {
  const [fontsLoaded] = useFonts({
    "Sansation-Regular": require("../../../assets/fonts/Sansation-Regular.ttf"),
    "Sansation-Bold": require("../../../assets/fonts/Sansation-Bold.ttf"),
    "Sansation-Light": require("../../../assets/fonts/Sansation-Light.ttf"),
  });

  return fontsLoaded;
};
