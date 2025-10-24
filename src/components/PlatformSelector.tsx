import usePlatforms from "@/hooks/usePlatforms";
import { Button, Menu, Portal } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";

function PlatformSelector() {

    const {data, error} = usePlatforms()

    if(error) return null
  return (
    <div>
      <Menu.Root>
        <Menu.Trigger asChild>
            <Button bg="#222" color={"#fff"} fontSize={"1rem"}> 
                Platforms<BsChevronDown/>
            </Button>
        </Menu.Trigger>
        <Portal>
            <Menu.Positioner>
                <Menu.Content>
                    {data.map(platform => <Menu.Item value={platform.name} key={platform.id}>{platform.name}</Menu.Item>)}
                </Menu.Content>
            </Menu.Positioner>
        </Portal>
      </Menu.Root>
    </div>
  );
}

export default PlatformSelector;