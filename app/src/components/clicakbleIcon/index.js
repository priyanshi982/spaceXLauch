import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";

const ClickableIcon = (props) => {
  const {
    styles,
    iconName = "close-outline",
    onPress,
    color = "white",
    size = 20,
  } = props || {};

  return (
    <TouchableOpacity onPress={onPress} style={styles}>
      <Ionicons name={iconName} size={size} color={color} style={styles} />
    </TouchableOpacity>
  );
};

export default ClickableIcon;
