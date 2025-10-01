import React from "react";
import { Text, View } from "react-native";
import { YELLOW_REGULAR } from "../../helper/colorConstant";
import ClickableIcon from "../clicakbleIcon";
import styles from "./styles";

const EmptyContainer = (props) => {
  const { heading = "No Mission Found", subHeading = "" } = props || {};

  return (
    <View style={styles.emptycontainer}>
      <ClickableIcon
        styles={styles.iconStyle}
        iconName={"alert-circle"}
        color={YELLOW_REGULAR}
        size={70}
      />
      <Text style={styles.notFound}>{heading}</Text>
      {subHeading && <Text style={styles.notFoundSub}>{subHeading}</Text>}
    </View>
  );
};

export default EmptyContainer;
