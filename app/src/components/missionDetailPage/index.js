import { useNavigation } from "@react-navigation/native";
import React, { useEffect } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useDispatch, useSelector } from "react-redux";
import { fetchMissionsDetails } from "../../network/reducer";
import Header from "../header";
import Loader from "../loader";
import styles from "./styles";

const MissionDetailPage = ({ route }) => {
  const { id = "" } = route.params || {};
  const { missionData, loadingDetails } = useSelector(
    (state) => state.missionsReducer
  );
  const dispatch = useDispatch();
  const navigation = useNavigation();

  useEffect(() => {
    dispatch(fetchMissionsDetails({ id }));
  }, []);

  const {
    full_name,
    region,
    locality,
    status,
    images,
    latitude,
    longitude,
    launch_attempts,
    launch_successes,
    rockets,
    details,
  } = missionData || {};

  const getAboutLine = (head, subHead) => {
    return (
      <View style={styles.rowConatiner}>
        <Text style={styles.headTxt}>{head} </Text>
        <Text style={styles.subHeadTxt}>{subHead}</Text>
      </View>
    );
  };

  const naviagteToMap = () => {
    navigation?.navigate("MapComponent", {
      destination: {
        latitude,
        longitude,
      },
    });
  };
  return (
    <View style={styles.mainConatiner}>
      <Header navigation={navigation} />
      <Loader isLoading={loadingDetails} containerStyle={styles.loaderStyle} />
      <ScrollView
        style={styles.scrollView}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <Image source={{ uri: images?.large?.[0] }} style={styles.img} />
        <View style={styles.contentContainer}>
          <Text style={styles.nameTxt}>{full_name}</Text>
          <Text style={styles.loactionTxt}>
            {locality}, {region}
          </Text>
          <View style={styles.divider} />

          <Text style={styles.detailTxt}>{details}</Text>

          <View style={styles.aboutConatiner}>
            <Text style={styles.aboutTxt}>ABOUT</Text>
            {getAboutLine("Status", status)}
            {getAboutLine("Launch Attempts", launch_attempts)}
            {getAboutLine("Successful Launches", launch_successes)}
            {getAboutLine("Rockets Used", rockets?.length)}
          </View>

          {latitude && longitude && (
            <View style={styles.mapContainer}>
              <View style={styles.mapHead}>
                <Text style={styles.mapTxt}>MAP</Text>
                <Text style={styles.navigateTxt} onPress={naviagteToMap}>
                  Get Directions
                </Text>
              </View>
              <TouchableOpacity onPress={naviagteToMap} style={styles.mapStyle}>
                <MapView
                  style={styles.mapStyle}
                  initialCamera={{
                    center: {
                      latitude: latitude,
                      longitude: longitude,
                    },
                    zoom: 5,
                    pitch: 0,
                    heading: 0,
                    altitude: 1000,
                  }}
                  scrollEnabled={false}
                  zoomEnabled={false}
                  rotateEnabled={false}
                  pitchEnabled={false}
                >
                  <Marker
                    coordinate={{ latitude, longitude }}
                    title={full_name}
                  />

                  {/* <Marker coordinate={{ latitude, longitude }}>
                  <Ionicons name="locate-outline" size={32} color="black" />
                </Marker> */}
                </MapView>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default MissionDetailPage;
