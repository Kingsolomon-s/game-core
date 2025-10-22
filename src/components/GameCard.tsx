import type { Game } from "@/hooks/useGames";
import { Card, Image } from "@chakra-ui/react";

interface GameProps {
  game: Game;
}

function GameCard({ game }: GameProps) {
  return (
    <Card.Root borderRadius={10} overflow="hidden">
      <Card.Body padding={0}>
        <Image src={game.background_image} alt={game.name} />
        <Card.Title margin={5} fontSize="1xl">
          {game.name}
        </Card.Title>
      </Card.Body>
    </Card.Root>
  );
}
export default GameCard;
