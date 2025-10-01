import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  missionItems: [],
  loading: false,
  error: null,
  loadingDetails: false,
};

const missionsSlice = createSlice({
  name: "missionsReducer",
  initialState,
  reducers: {
    fetchMissionsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchMissionsSuccess: (state, action) => {
      state.loading = false;
      state.missionItems = action.payload;
    },
    fetchMissionsFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchMissionsDetails: (state) => {
      state.loadingDetails = true;
      state.errorDetails = null;
    },
    missionsDetailsSuccess: (state, action) => {
      state.loadingDetails = false;
      state.missionData = action.payload;
      state.errorDetails = null;
    },
    missionsDetailsFailed: (state, action) => {
      state.loadingDetails = false;
      state.errorDetails = action.payload;
    },
  },
});

export const {
  fetchMissionsStart,
  fetchMissionsSuccess,
  fetchMissionsFailed,
  fetchMissionsDetails,
  missionsDetailsSuccess,
  missionsDetailsFailed,
} = missionsSlice.actions;
export default missionsSlice.reducer;
