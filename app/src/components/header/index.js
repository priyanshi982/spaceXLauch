import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";

const Header = (props) => {
  const { navigation, onNaviagateClick, isNavigate = false } = props || {};

  const navigateToScreen = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.headerConatiner}>
      <View style={styles.header}>
        {navigation && (
          <TouchableOpacity style={styles.backCta} onPress={navigateToScreen}>
            <Ionicons name="arrow-back" size={16} color="#fff" />
          </TouchableOpacity>
        )}
        <Image
          style={styles.imgStyle}
          source={require("../../../../assets/images/logo.png")}
          resizeMode="contain"
        />
      </View>
      {isNavigate && (
        <Text style={styles.navigateTxt} onPress={onNaviagateClick}>
          Navigate
        </Text>
      )}
    </View>
  );
};

export default Header;
