import { Card, Skeleton, HStack } from "@chakra-ui/react";

function GameCardSkeleton() {
  return (
    <Card.Root borderRadius={10} overflow="hidden">
      <Card.Body padding={0}>
        <Skeleton aspectRatio={16 / 9} />
        
        <Skeleton height="28px" margin="20px 20px 10px" />
        
        <HStack justifyContent="space-between" margin="0 20px 20px">
          <Skeleton height="20px" width="120px" />
          <Skeleton height="32px" width="50px" />
        </HStack>
      </Card.Body>
    </Card.Root>
  );
}

export default GameCardSkeleton;