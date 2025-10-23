import type { Game } from "@/hooks/useGames";
import { Card, Image } from "@chakra-ui/react";
import PlatformIconList from "./PlatformIconList";

interface GameProps {
  game: Game;
}

function GameCard({ game }: GameProps) {
  return (
    <Card.Root borderRadius={10} overflow="hidden">
      <Card.Body padding={0}>
        <Image src={game.background_image} alt={game.name} />
        <Card.Title margin={"20px 20px 10px"} fontSize="xl">
          {game.name}
        </Card.Title>
        <PlatformIconList
          platforms={game.parent_platforms.map((p) => p.platform)}
        />
      </Card.Body>
    </Card.Root>
  );
}
export default GameCard;
