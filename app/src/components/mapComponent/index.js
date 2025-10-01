import { useNavigation } from "@react-navigation/native";
import * as Location from "expo-location";
import React, { useEffect, useRef, useState } from "react";
import { Alert, Linking, View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import MapViewDirections from "react-native-maps-directions";
import { isIOS } from "../../helper";
import { GOOGLE_MAPS_APIKEY } from "../../helper/constant";
import EmptyContainer from "../emptyContainer";
import Header from "../header";
import Loader from "../loader";
import styles from "./styles";

const MapComponent = (props) => {
  const { route } = props || {};
  const { destination } = route?.params || {};
  const [origin, setOrigin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [directionsFound, setDirectionsFound] = useState(true);
  const mapRef = useRef(null);
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          Alert.alert(
            "Permission denied",
            "Location permission is required to show directions."
          );
          setLoading(false);
          return;
        }
        const loc = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Highest,
        });
        setOrigin({
          latitude: loc?.coords?.latitude,
          longitude: loc?.coords?.longitude,
        });
      } catch (e) {
        Alert.alert("Error", e.message || "Failed to get location");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const openDirections = async (destLat, destLng) => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      alert("Permission to access location was denied");
      return;
    }

    const { latitude, longitude } = origin;

    const url = isIOS()
      ? `http://maps.apple.com/?saddr=${latitude},${longitude}&daddr=${destLat},${destLng}`
      : `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${destLat},${destLng}`;

    Linking.openURL(url);
  };

  const onNaviagateClick = () => {
    openDirections(destination?.latitude, destination?.longitude);
  };

  const noDirectionFound = () => {
    setDirectionsFound(false);
    Alert.alert("Directions Not found", "Cannot Seem to find a way there");
  };

  return origin ? (
    <View style={styles.mapStyle}>
      <Header
        navigation={navigation}
        onNaviagateClick={onNaviagateClick}
        isNavigate={directionsFound}
      />
      <Loader isLoading={loading} />
      <MapView
        ref={mapRef}
        style={styles.mapStyle}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: origin.latitude,
          longitude: origin.longitude,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        <Marker coordinate={destination} />

        <MapViewDirections
          origin={origin}
          destination={destination}
          apikey={GOOGLE_MAPS_APIKEY}
          strokeWidth={4}
          strokeColor="blue"
          optimizeWaypoints={true}
          onReady={(result) => {
            if (mapRef.current && result.coordinates.length) {
              mapRef.current.fitToCoordinates(result.coordinates, {
                edgePadding: { top: 80, right: 40, bottom: 80, left: 40 },
                animated: true,
              });
            }
          }}
          onError={(_err) => {
            noDirectionFound();
          }}
        />
      </MapView>
    </View>
  ) : (
    <>
      <Header navigation={navigation} />
      <EmptyContainer
        heading={"Location Not Found"}
        subHeading={"The destination location is not valid for this mission."}
      />
    </>
  );
};

export default MapComponent;
