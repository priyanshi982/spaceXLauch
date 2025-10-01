/**
 * Loader Components Styles.
 */
import { Dimensions, StyleSheet } from "react-native";

const { height, width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  loaderContainer: {
    zIndex: 1,
    height: height,
    width: width,
    position: "absolute",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "white",
    color: "red",
  },
  indicator: {
    height: 40,
    width: 40,
    borderRadius: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
  },
});
