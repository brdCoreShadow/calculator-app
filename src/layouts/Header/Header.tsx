import { IChildProps } from "@/utils/types";
import * as SC from "./HeaderStyled"

const Header: React.FC<IChildProps> = ({ children }) => {
  return <SC.HeaderCon>{children}</SC.HeaderCon>;
};

export default Header;
