const API_TOKEN = "7200653ef45c4975885bb8b4eb7d05b0";
const API_URL = "https://api.rawg.io/api";

const getURI = (url, params) => {
  return [url, params].join("?");
};

const getQuery = (params) => {
  return Object.entries(params)
    .map(([key, value]) => `${key}=${value}`)
    .join("&");
};

const fetchData = async (url, params) => {
  const requiredQueryParams = {
    key: API_TOKEN,
  };

  const response = await fetch(
    getURI(
      API_URL + "/" + url,
      getQuery({ ...requiredQueryParams, ...params }),
    ),
  );

  const data = await response.json();

  return data.results;
};
export { fetchData };
