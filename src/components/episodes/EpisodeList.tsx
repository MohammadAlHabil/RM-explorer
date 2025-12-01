import type { Episode } from "../../api/types";
import "./EpisodeList.css";

interface EpisodeListProps {
  episodes: Episode[];
  isLoading?: boolean;
}

export function EpisodeList({ episodes, isLoading }: EpisodeListProps) {
  if (isLoading) {
    return (
      <div className="episode-list-loading">
        <p>Loading episodes...</p>
      </div>
    );
  }

  if (episodes.length === 0) {
    return (
      <div className="episode-list-empty">
        <p>No episodes found</p>
      </div>
    );
  }

  return (
    <div className="episode-list">
      <h3>Episodes ({episodes.length})</h3>
      <div className="episode-grid">
        {episodes.map((episode) => (
          <div key={episode.id} className="episode-card">
            <div className="episode-code">{episode.episode}</div>
            <div className="episode-name">{episode.name}</div>
            <div className="episode-air-date">{episode.air_date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
