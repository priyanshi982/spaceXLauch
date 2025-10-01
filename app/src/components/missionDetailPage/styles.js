import { StyleSheet } from "react-native";
import { getDeviceWidth } from "../../helper";
import { GREY_BACK, REGULAR_GREY9 } from "../../helper/colorConstant";

const styles = StyleSheet.create({
  mainConatiner: {
    flex: 1,
    backgroundColor: "white",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "transparent",
    marginBottom: 60,
    overflow: "visible",
  },
  contentContainer: {
    padding: 16,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 16,
    backgroundColor: "white",
    zIndex: 99,
    marginTop: -20,
  },
  aboutConatiner: {
    marginTop: 12,
    borderColor: REGULAR_GREY9,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  divider: {
    height: 1,
    width: "100%",
    backgroundColor: REGULAR_GREY9,
    marginVertical: 8,
  },
  mapContainer: {
    marginTop: 24,
  },
  mapTxt: { fontFamily: "Sansation-Bold", fontSize: 18, marginBottom: 8 },
  mapStyle: {
    height: 280,
    borderColor: REGULAR_GREY9,
    borderRadius: 8,
    borderWidth: 1,
    overflow: "hidden",
  },
  img: { width: getDeviceWidth(), height: 250 },
  rowConatiner: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
    backgroundColor: GREY_BACK,
    padding: 8,
    borderRadius: 4,
  },

  mapHead: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  navigateTxt: {
    color: "orange",
    textDecorationLine: "underline",
    fontFamily: "Sansation-Bold",
  },
  loaderStyle: { backgroundColor: "white" },
  nameTxt: {
    fontSize: 24,
    fontWeight: "bold",
    fontFamily: "Sansation-Bold",
  },
  loactionTxt: {
    fontSize: 16,
    color: "gray",
    marginTop: 4,
    fontFamily: "Sansation-Regular",
  },
  detailTxt: {
    fontSize: 14,
    fontFamily: "Sansation-Regular",
  },
  aboutTxt: {
    fontSize: 18,
    marginBottom: 8,
    fontFamily: "Sansation-Bold",
  },
  headTxt: {
    fontSize: 14,
    fontFamily: "Sansation-Bold",
  },
  subHeadTxt: {
    textTransform: "capitalize",
    paddingRight: 2,
    fontSize: 14,
    fontFamily: "Sansation-Regular",
  },
});

export default styles;
