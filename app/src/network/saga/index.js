import { all, call, put, takeLatest } from "redux-saga/effects";
import { BASE_URL, makeNetworkCall } from "../apiEndpoints";
import {
  fetchMissionsDetails,
  fetchMissionsFailed,
  fetchMissionsStart,
  fetchMissionsSuccess,
  missionsDetailsFailed,
  missionsDetailsSuccess,
} from "../reducer";

export const getAllMissions = () => {
  const config = {
    method: "GET",
    url: BASE_URL + "v5/launches",
  };
  return makeNetworkCall(config);
};

function* fetchMissionsSaga() {
  try {
    const response = yield call(getAllMissions);
    yield put(fetchMissionsSuccess(response?.data));
  } catch (err) {
    yield put(fetchMissionsFailed(err.message));
  }
}

export const getMissionDetail = (action) => {
  const { id } = action.payload || {};

  const config = {
    method: "GET",
    url: BASE_URL + "v4/launchpads/" + id,
  };
  return makeNetworkCall(config);
};

function* fetchMissionDetailsSaga(action) {
  try {
    const response = yield call(getMissionDetail, action);
    yield put(missionsDetailsSuccess(response?.data));
  } catch (err) {
    yield put(missionsDetailsFailed(err.message));
  }
}

function* watchMissions() {
  yield takeLatest(fetchMissionsStart, fetchMissionsSaga);
  yield takeLatest(fetchMissionsDetails, fetchMissionDetailsSaga);
}

export default function* rootSaga() {
  yield all([watchMissions()]);
}
