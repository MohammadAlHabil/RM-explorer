import { useQuery } from "@tanstack/react-query";
import { characterEndpoints, episodeEndpoints } from "../api/endpoints";
import type { Character, Episode } from "../api/types";
import { API_CONFIG } from "../utils/constants";

interface CharacterWithEpisodes {
  character: Character;
  episodes: Episode[];
}

/**
 * Custom hook to fetch a single character with their episodes
 * @param id - Character ID
 */
export function useCharacter(id: number) {
  return useQuery<CharacterWithEpisodes, Error>({
    queryKey: ["character", id],
    queryFn: async () => {
      // Fetch character details
      const character = await characterEndpoints.getCharacter(id);

      // Extract episode IDs from URLs
      const episodeIds = character.episode.map((url) => {
        const parts = url.split("/");
        return parseInt(parts[parts.length - 1], 10);
      });

      // Fetch all episodes in parallel
      const episodes = await episodeEndpoints.getMultipleEpisodes(episodeIds);

      return { character, episodes };
    },
    staleTime: API_CONFIG.STALE_TIME,
    gcTime: API_CONFIG.CACHE_TIME,
    retry: 1,
  });
}
