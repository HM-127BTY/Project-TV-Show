import { fetchData } from "./api.js";
import { makePageForEpisodes } from "./script.js";
import { searchEpisode } from "./searchEpisode.js";
import { selectEpisode } from "./selectEpisode.js";

export function loadEpisodes(showId) {
  fetchData(`https://api.tvmaze.com/shows/${showId}/episodes`)
    .then((episodes) => {
      if (document.getElementById("select-show").value !== String(showId)) {
        return;
      }
      makePageForEpisodes(episodes);
      searchEpisode(episodes);
      selectEpisode(episodes);
    })
    .catch((error) => {
      console.error(error);
      const root = document.getElementById("root");
      root.textContent = "Sorry, we couldn't load the episodes.";
    });
}
