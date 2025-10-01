import { StatusBar, StyleSheet } from "react-native";
import { getDeviceWidth, isIOS } from "../../helper";
import { REGULAR_GREY9 } from "../../helper/colorConstant";

const styles = StyleSheet.create({
  headerConatiner: {
    backgroundColor: "black",
    width: getDeviceWidth(),
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: isIOS() ? 12 : StatusBar.currentHeight + 12,
    zIndex: 10,
  },
  backCta: {
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 6,
    borderRadius: 20,
    borderColor: REGULAR_GREY9,
    borderWidth: 1,
    alignSelf: "center",
  },
  imgStyle: {
    height: 40,
    width: "50%",
  },
  header: {
    flexDirection: "row",
  },
  navigateTxt: {
    color: "orange",
    textDecorationLine: "underline",
  },
});

export default styles;
