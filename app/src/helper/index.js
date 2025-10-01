import { Dimensions, Platform } from "react-native";

export const isIOS = () => {
  return Platform.OS === "ios";
};

export const getDeviceWidth = () => {
  return Dimensions.get("window").width;
};

export const getDeviceHeight = () => {
  return Dimensions.get("window").height;
};
