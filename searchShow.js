import { makePageForShows } from "./createShowCard.js";

export function searchShow(showList) {
  const searchBar = document.getElementById("search-episode");
  searchBar.value = "";

  searchBar.oninput = () => {
    const searchInput = searchBar.value.toLowerCase();

    const filteredShows = showList.filter((show) => {
      return show.name.toLowerCase().includes(searchInput);
    });
    makePageForShows(filteredShows);
  };
}
