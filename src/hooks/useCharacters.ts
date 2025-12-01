import { useQuery } from "@tanstack/react-query";
import { characterEndpoints } from "../api/endpoints";
import type { ApiResponse, Character } from "../api/types";
import { API_CONFIG } from "../utils/constants";

/**
 * Custom hook to fetch characters with pagination and search
 * @param page - Current page number
 * @param searchQuery - Search query string
 */
export function useCharacters(page: number, searchQuery: string) {
  return useQuery<ApiResponse<Character>, Error>({
    queryKey: ["characters", page, searchQuery],
    queryFn: () =>
      characterEndpoints.getCharacters(page, searchQuery || undefined),
    staleTime: API_CONFIG.STALE_TIME,
    gcTime: API_CONFIG.CACHE_TIME,
    retry: 1,
    // Keep previous data while fetching new page
    placeholderData: (previousData) => previousData,
  });
}
