import { HStack, Image } from "@chakra-ui/react";
import logo from "../assets/gameCore.jpg";
import ColorModeSwitch from "./ColorModeSwitch";
import SearchInput from "./SearchInput";

interface Props {
    onSearch: (searchText: string) => void
}


function NavBar({onSearch}: Props) {
  return (
    <HStack padding="10px 20px" gap={3}>
      <Image src={logo} boxSize="50px" borderRadius={"8px"}/>
      <SearchInput onSearch={onSearch} />
      <ColorModeSwitch />
    </HStack>
  );
}
export default NavBar;
