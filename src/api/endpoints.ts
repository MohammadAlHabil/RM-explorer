import { apiClient } from "./client";
import type { Character, Episode, ApiResponse } from "./types";

export const characterEndpoints = {
  /**
   * Fetch paginated list of characters with optional search filter
   * @param page - Page number (default: 1)
   * @param name - Character name to search for
   */
  getCharacters: async (
    page: number = 1,
    name?: string,
  ): Promise<ApiResponse<Character>> => {
    const params: Record<string, string | number> = { page };
    if (name) {
      params.name = name;
    }
    const response = await apiClient.get<ApiResponse<Character>>("/character", {
      params,
    });
    return response.data;
  },

  /**
   * Fetch a single character by ID
   * @param id - Character ID
   */
  getCharacter: async (id: number): Promise<Character> => {
    const response = await apiClient.get<Character>(`/character/${id}`);
    return response.data;
  },
};

export const episodeEndpoints = {
  /**
   * Fetch a single episode by ID
   * @param id - Episode ID
   */
  getEpisode: async (id: number): Promise<Episode> => {
    const response = await apiClient.get<Episode>(`/episode/${id}`);
    return response.data;
  },

  /**
   * Fetch multiple episodes by IDs
   * @param ids - Array of episode IDs
   */
  getMultipleEpisodes: async (ids: number[]): Promise<Episode[]> => {
    if (ids.length === 0) return [];
    if (ids.length === 1) {
      const episode = await episodeEndpoints.getEpisode(ids[0]);
      return [episode];
    }
    const idsString = ids.join(",");
    const response = await apiClient.get<Episode[]>(`/episode/${idsString}`);
    return response.data;
  },
};
