import useGames from "@/hooks/useGames";
import { SimpleGrid, Text } from "@chakra-ui/react";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import type { Genre } from "@/hooks/useGenres";

interface Props {
  selectedGenre: Genre | null
}

function GameGrid({selectedGenre}: Props) {
  const { data, error, isLoading } = useGames(selectedGenre);
  const skeletons = [1, 2, 3, 4, 5, 6]
  
  return (
    <>
      {error && <Text>{error}</Text>}
      <SimpleGrid
        columns={{ sm: 1, md: 2, lg: 3, xl: 4 }}
        gap={5}
        padding={8}
      >
        {isLoading && skeletons.map(skeleton => <GameCardSkeleton  key={skeleton}/>)}
        {data.map((game) => {
          return <GameCard key={game.id} game={game} />;
        })} 
      </SimpleGrid>
    </>
  );
}



export default GameGrid;
