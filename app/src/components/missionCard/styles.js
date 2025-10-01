import { StyleSheet } from "react-native";
import { YELLOW_REGULAR } from "../../helper/colorConstant";

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  info: { flex: 1 },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
    fontFamily: "Sansation-Bold",
  },
  date: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
    fontFamily: "Sansation-Regular",
  },
  status: { fontSize: 14, fontWeight: "600", fontFamily: "Sansation-Regular" },
  iconStyles: {
    // position: "absolute",
    // right: 14,
    // top: "24%",
    borderRadius: 20,
    padding: 4,
    backgroundColor: YELLOW_REGULAR,
  },
});

export default styles;
