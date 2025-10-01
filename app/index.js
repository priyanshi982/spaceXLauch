import { Provider } from "react-redux";
import Loader from "./src/components/loader";
import styles from "./src/components/missionDetailPage/styles";
import { useAppFonts } from "./src/helper/util";
import StackNaviagtor from "./src/navigator";
import store from "./src/network/store";

export default function Index() {
  const fontsLoaded = useAppFonts();

  return (
    <Provider store={store}>
      <Loader isLoading={!fontsLoaded} containerStyle={styles.loaderStyle} />
      <StackNaviagtor />
    </Provider>
  );
}
