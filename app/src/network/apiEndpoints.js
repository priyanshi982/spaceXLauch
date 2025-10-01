export const BASE_URL = "https://api.spacexdata.com/";

export const makeNetworkCall = async (config) => {
  const { headers = generateHeaders(), url, data, method } = config || {};
  let response = {};

  const defaultErrorString = "Something went wrong try after sometime";

  const res = await fetch(url, {
    method: method,
    headers: headers,
    body: JSON.stringify(data),
  });

  try {
    if (res) {
      if (res.status === 200 || res.status === 201) {
        response.status = res.status;
        response.data = await res.json();
      } else if (res.status === 404) {
        response.data = await res.json();
        response.status = 404;
        response.message = "UnAuthorized";
      } else {
        response.data = await res.json();
        response.status = res.status;
      }

      if (response.status !== 200) {
        response.message =
          response.data.message ?? "Something went wrong try after sometime";
        response.status = 200;
        response = { message: defaultErrorString, status: 200 };
      }
    }
  } catch (_error) {
    response.message = defaultErrorString;
    response.status = 100;
  }

  return response;
};

export const generateHeaders = () => {
  const headers = {
    ["Content-Type"]: "application/json",
  };

  return headers;
};
