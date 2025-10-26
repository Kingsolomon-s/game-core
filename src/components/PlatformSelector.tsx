import type { Platform } from "@/hooks/useGames";
import usePlatforms from "@/hooks/usePlatforms";
import { Button, Menu, Portal } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";

interface Props {
  onSelectPlatform: (platform: Platform) => void,
  selectedPlatform: Platform | null
}

function PlatformSelector({onSelectPlatform, selectedPlatform}: Props) {

    const {data, error} = usePlatforms()
    console.log("platform data" , data);
    

    if(error) return null
  return (
    <div>
      <Menu.Root>
        <Menu.Trigger asChild>
            <Button bg="#222" color={"#fff"} fontSize={"1rem"}> 
                {selectedPlatform?.name || "Platforms"}<BsChevronDown/>
            </Button>
        </Menu.Trigger>
        <Portal>
            <Menu.Positioner>
                <Menu.Content>
                    {data.map(platform => <Menu.Item onClick={() => onSelectPlatform(platform)} value={platform.name} key={platform.id}>{platform.name}</Menu.Item>)}
                </Menu.Content>
            </Menu.Positioner>
        </Portal>
      </Menu.Root>
    </div>
  );
}

export default PlatformSelector;