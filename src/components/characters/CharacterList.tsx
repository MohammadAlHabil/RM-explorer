import type { Character } from "../../api/types";
import { CharacterCard } from "./CharacterCard";
import "./CharacterList.css";

interface CharacterListProps {
  characters: Character[];
}

export function CharacterList({ characters }: CharacterListProps) {
  if (characters.length === 0) {
    return (
      <div className="empty-state">
        <p>No characters found</p>
        <span>Try adjusting your search</span>
      </div>
    );
  }

  return (
    <div className="character-list">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
}
