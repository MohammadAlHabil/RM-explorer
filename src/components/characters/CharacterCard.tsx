import { Link } from "react-router-dom";
import type { Character } from "../../api/types";
import "./CharacterCard.css";

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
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
    <Link to={`/character/${character.id}`} className="character-card">
      <div className="character-image-wrapper">
        <img
          src={character.image}
          alt={character.name}
          className="character-image"
          loading="lazy"
        />
      </div>
      <div className="character-info">
        <h3 className="character-name">{character.name}</h3>
        <div className="character-status">
          <span
            className="status-indicator"
            style={{ backgroundColor: getStatusColor(character.status) }}
          />
          <span>
            {character.status} - {character.species}
          </span>
        </div>
        <div className="character-location">
          <span className="location-label">Last known location:</span>
          <span className="location-name">{character.location.name}</span>
        </div>
      </div>
    </Link>
  );
}
