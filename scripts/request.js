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

// const API_URL2 = "https://gamerpower.com/api";

// const getPowerURI = (url, params) => {
//   return [url, params].join("?");
// };
// const fetchData2 = async (url, params) => {
//   const response2 = await fetch(
//     getPowerURI(API_URL2 + "/" + url, getQuery({ ...params })),
//     { headers: { "Access-Control-Allow-Origin": "*" } },
//   );
//   const data = await response2.json();
//   return data.results;
// };
// export { fetchData2 };
