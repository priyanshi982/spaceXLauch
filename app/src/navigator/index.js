import { createStackNavigator } from "@react-navigation/stack";
import HomePage from "../components/homePage";
import MapComponent from "../components/mapComponent";
import MissionDetailPage from "../components/missionDetailPage";

const Stack = createStackNavigator();

export default function StackNaviagtor() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomePage} />
      <Stack.Screen name="MissionDetail" component={MissionDetailPage} />
      <Stack.Screen name="MapComponent" component={MapComponent} />
    </Stack.Navigator>
  );
}
