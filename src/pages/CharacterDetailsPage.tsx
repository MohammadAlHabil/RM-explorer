import { useParams, useNavigate } from "react-router-dom";
import { useCharacter } from "../hooks/useCharacter";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { ErrorMessage } from "../components/common/ErrorMessage";
import { EpisodeList } from "../components/episodes/EpisodeList";
import "./CharacterDetailsPage.css";

export function CharacterDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const characterId = parseInt(id || "0", 10);

  const { data, isLoading, error, refetch } = useCharacter(characterId);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error.message || "Failed to load character details"}
        onRetry={() => refetch()}
      />
    );
  }

  if (!data) {
    return <ErrorMessage message="Character not found" />;
  }

  const { character, episodes } = data;

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "alive":
        return "#55cc44";
      case "dead":
        return "#d63d2e";
      default:
        return "#9e9e9e";
    }
  };

  return (
    <div className="character-details-page">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back to Characters
      </button>

      <div className="character-details">
        <div className="character-header">
          <img
            src={character.image}
            alt={character.name}
            className="character-detail-image"
          />
          <div className="character-header-info">
            <h1>{character.name}</h1>
            <div className="status-info">
              <span
                className="status-dot"
                style={{ backgroundColor: getStatusColor(character.status) }}
              />
              <span className="status-text">
                {character.status} - {character.species}
              </span>
            </div>
          </div>
        </div>

        <div className="character-info-grid">
          <div className="info-card">
            <h3>Gender</h3>
            <p>{character.gender}</p>
          </div>
          <div className="info-card">
            <h3>Origin</h3>
            <p>{character.origin.name}</p>
          </div>
          <div className="info-card">
            <h3>Last Location</h3>
            <p>{character.location.name}</p>
          </div>
          {character.type && (
            <div className="info-card">
              <h3>Type</h3>
              <p>{character.type}</p>
            </div>
          )}
        </div>

        <EpisodeList episodes={episodes} />
      </div>
    </div>
  );
}
