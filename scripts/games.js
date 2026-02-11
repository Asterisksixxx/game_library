import { fetchData } from "./request.js";

////////////////////////////////

// const _getGamesDevelopersList = async () => {
//   const GamesDevelopersList = await fetchData("developers", { page_size: 40 });
//   console.log(GamesDevelopersList);
// };
// _getGamesDevelopersList();

const _getDeveloperDetails = async () => {
  const DeveloperDetails = await fetchData("developers/18893", {});
  console.log(DeveloperDetails);
};
_getDeveloperDetails();

// const _getGameList = async () => {
//   const gameList = await fetchData("games", { page_size: 6 });
//   console.log(gameList);
// };
// _getGameList();

// const _getPlatformList = async () => {
//   const platformList = await fetchData("platforms", { page_size: 5 });
//   platformList.forEach((platform) => {
//     console.log(platform.image_background);
//   });
//   console.log(platformList);
// };
// _getPlatformList();

// const _getMostPopularGamesList = async () => {
//   const gameList = await fetchData("games", { page_size: 300 });
//   console.log(gameList);
//   const mostPopularGamesList = gameList.filter(
//     (game) => game.ratings_count >= 4000,
//   );
//   console.log(mostPopularGamesList);
// };
// _getMostPopularGamesList();
