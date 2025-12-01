import { useState } from "react";
import { useCharacters } from "../hooks/useCharacters";
import { useDebounce } from "../hooks/useDebounce";
import { SearchBar } from "../components/characters/SearchBar";
import { CharacterList } from "../components/characters/CharacterList";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { ErrorMessage } from "../components/common/ErrorMessage";
import { API_CONFIG } from "../utils/constants";
import "./CharactersPage.css";

export function CharactersPage() {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, API_CONFIG.DEBOUNCE_DELAY);

  const { data, isLoading, error, refetch } = useCharacters(
    page,
    debouncedSearch,
  );

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    setPage(1); // Reset to page 1 on new search
  };

  const handlePreviousPage = () => {
    if (data?.info.prev) {
      setPage((prev) => Math.max(1, prev - 1));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNextPage = () => {
    if (data?.info.next) {
      setPage((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="characters-page">
      <header className="page-header">
        <h1>Rick and Morty Characters</h1>
        <p>Explore the multiverse of characters</p>
      </header>

      <SearchBar
        value={searchInput}
        onChange={handleSearchChange}
        placeholder="Search characters by name..."
      />

      {isLoading && <LoadingSpinner />}

      {error && (
        <ErrorMessage
          message={error.message || "Failed to load characters"}
          onRetry={() => refetch()}
        />
      )}

      {data && !isLoading && !error && (
        <>
          <CharacterList characters={data.results} />

          <div className="pagination">
            <button
              onClick={handlePreviousPage}
              disabled={!data.info.prev}
              className="pagination-button"
            >
              ← Previous
            </button>
            <span className="page-info">
              Page {page} of {data.info.pages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={!data.info.next}
              className="pagination-button"
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
