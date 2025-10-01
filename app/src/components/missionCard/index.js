import { useNavigation } from "@react-navigation/native";
import moment from "moment";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import ClickableIcon from "../clicakbleIcon";
import styles from "./styles";

const MissionCard = (props) => {
  const { item } = props;
  const navigation = useNavigation();

  const getDate = (date) => {
    const dateFormatted = moment(date);
    return dateFormatted.format("DD-MM-YYYY");
  };

  const onPress = () => {
    navigation?.navigate("MissionDetail", {
      id: item?.launchpad,
    });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <>
        <Image source={{ uri: item.links.patch?.small }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.date}>{getDate(item.date_utc)}</Text>
          <Text
            style={[styles.status, { color: item.success ? "green" : "red" }]}
          >
            {item.success ? "Success" : "Failed"}
          </Text>
        </View>
      </>
      <ClickableIcon
        styles={styles.iconStyles}
        onPress={onPress}
        color={"black"}
        size={20}
        iconName="chevron-forward-outline"
      />
    </TouchableOpacity>
  );
};

export default MissionCard;
