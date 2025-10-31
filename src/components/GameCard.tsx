import type { Game } from "@/hooks/useGames";
import { Card, Image, HStack } from "@chakra-ui/react";
import PlatformIconList from "./PlatformIconList";
import CriticScore from "./CriticScore";
import getCroppedImageUrl from "@/services/image-url";
import Emoji from "./Emoji";

interface GameProps {
  game: Game;
}

function GameCard({ game }: GameProps) {
  return (
    <Card.Root borderRadius={10} overflow="hidden" >
      <Card.Body padding={0}>
        <Image src={getCroppedImageUrl(game.background_image)} alt={game.name} />
        <HStack justifyContent={"space-between"} margin={"20px 20px 10px"}>
          <PlatformIconList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>
        <Card.Title margin={"10px 20px 20px"} fontSize="xl">
          {game.name}<Emoji rating={game.rating_top} /> 
        </Card.Title>
      </Card.Body>
    </Card.Root>
  );
}
export default GameCard;
