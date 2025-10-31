import useGenres, { type Genre } from "@/hooks/useGenres";
import getCroppedImageUrl from "@/services/image-url";
import { HStack, List, Image, Spinner, Button, Heading } from "@chakra-ui/react";

interface Props {
  onSelectGenre: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

function GenreList({ onSelectGenre, selectedGenre }: Props) {
  const { data, isLoading, error } = useGenres()

  if (error) return null
  if (isLoading) return <Spinner />
  return (
    <>
      <Heading fontSize="2rem" marginY={3}>Genre</Heading>
      <List.Root listStyleType={"none"}>
        {data.map(genre => <List.Item key={genre.id} paddingY={"5px"}>
          <HStack>
            <Image objectFit="cover" boxSize={"32px"} borderRadius={8} src={getCroppedImageUrl(genre.image_background)} />
            <Button fontWeight={genre.id === selectedGenre?.id ? "bold" : "normal"} onClick={() => onSelectGenre(genre)
            } variant="ghost" fontSize={"lg"}>{genre.name}</Button>
          </HStack>
        </List.Item>)}
      </List.Root>
    </>
  );
}

export default GenreList;