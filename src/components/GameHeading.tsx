import type { GameQuery } from "@/App";
import { Heading } from "@chakra-ui/react";

interface Props {
    gameQuery: GameQuery
}

function GameHeading({ gameQuery }: Props) {
    const heading = `${gameQuery.platform?.name || ""} ${gameQuery.genre?.name || ""} Games`
    return (
        <Heading marginY={5} fontSize={"2rem"} as="h1">{heading}</Heading>
    );
}

export default GameHeading;