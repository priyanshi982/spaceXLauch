/**
 * Loader
 */
import React from "react";
import { ActivityIndicator, View } from "react-native";
import { styles } from "./styles";

const Loader = (props) => {
  const { isLoading, containerStyle = {} } = props;
  return isLoading ? (
    <View style={[styles.loaderContainer, containerStyle]}>
      <View style={styles.indicator}>
        <ActivityIndicator
          size={"large"}
          animating={isLoading}
          color={"black"}
        />
      </View>
    </View>
  ) : null;
};

export default Loader;
