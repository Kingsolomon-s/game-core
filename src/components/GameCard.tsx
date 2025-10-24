import type { Game } from "@/hooks/useGames";
import { Card, Image, HStack } from "@chakra-ui/react";
import PlatformIconList from "./PlatformIconList";
import CriticScore from "./CriticScore";
import getCroppedImageUrl from "@/services/image-url";

interface GameProps {
  game: Game;
}

function GameCard({ game }: GameProps) {
  return (
    <Card.Root borderRadius={10} overflow="hidden" >
      <Card.Body padding={0}>
        <Image src={getCroppedImageUrl(game.background_image)} alt={game.name} />
        <Card.Title margin={"20px 20px 10px"} fontSize="xl">
          {game.name}
        </Card.Title>
        <HStack justifyContent={"space-between"} margin={"0 20px 20px"}>
          <PlatformIconList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>
      </Card.Body>
    </Card.Root>
  );
}
export default GameCard;
