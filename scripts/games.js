import { fetchData } from "./request.js";

////////////////////////////////

const _getGameList = async () => {
  const gameList = await fetchData("games", { page_size: 2 });
  console.log(gameList);
  gameList.forEach((game) => console.log(game.metacritic));
};
_getGameList();

// const _getPlatformList = async () => {
//   const platformList = await fetchData("platforms", { page_size: 5 });
//   console.log(platformList);
// };
// _getPlatformList();
