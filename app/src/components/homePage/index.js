import React, { useEffect, useMemo, useState } from "react";
import { FlatList, RefreshControl, TextInput, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchMissionsStart } from "../../network/reducer";
import ClickableIcon from "../clicakbleIcon";
import EmptyContainer from "../emptyContainer";
import Header from "../header";
import Loader from "../loader";
import MissionCard from "../missionCard";
import styles from "./styles";

const HomePage = () => {
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();
  const { missionItems, loading } = useSelector(
    (state) => state.missionsReducer
  );

  useEffect(() => {
    dispatch(fetchMissionsStart());
  }, []);

  const renderItem = ({ item }) => {
    return <MissionCard item={item} />;
  };
  const filteredMissions = useMemo(() => {
    return missionItems.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, missionItems]);

  const onPress = () => {
    setSearch("");
  };

  useEffect(() => {
    if (refreshing && !loading) {
      setRefreshing(false);
    }
  }, [refreshing, loading]);

  const onRefresh = () => {
    dispatch(fetchMissionsStart());
    setRefreshing(true);
  };

  const emptyList = () => {
    return (
      <EmptyContainer
        subHeading={`We couldn’t find any missions matching your search criteria. Try adjusting your filters or search keywords to see available missions`}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.searchbarConatiner}>
        <TextInput
          placeholder="Search mission"
          placeholderTextColor={"grey"}
          style={styles.searchBar}
          value={search}
          onChangeText={setSearch}
        />
        {search !== "" && (
          <ClickableIcon styles={styles.iconStyles} onPress={onPress} />
        )}
      </View>
      <Loader isLoading={loading && !refreshing} />

      <FlatList
        data={filteredMissions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.contentContainerStyle}
        initialNumToRender={16}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={emptyList}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["black"]}
            tintColor={"black"}
            progressViewOffset={10}
          />
        }
      />
    </View>
  );
};

export default HomePage;
