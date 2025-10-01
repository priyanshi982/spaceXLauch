import { StatusBar, StyleSheet } from "react-native";
import { isIOS } from "../../helper";
import { REGULAR_GREY } from "../../helper/colorConstant";

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: isIOS() ? 0 : StatusBar.currentHeight },
  searchbarConatiner: {
    backgroundColor: "black",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  searchBar: {
    borderWidth: 1,
    borderColor: REGULAR_GREY,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: "white",
  },
  contentContainerStyle: {
    paddingBottom: 20,
    paddingTop: 18,
    paddingHorizontal: 16,
  },
  iconStyles: {
    position: "absolute",
    right: 14,
    top: "24%",
  },
});

export default styles;
