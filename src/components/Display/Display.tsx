import { ICalculator } from "@/utils/types";
import * as SC from "./DisplayStyled"

const Display:React.FC<Partial <ICalculator>> = ({task}) => {
    
    const displayTaks = task!.length === 0 ? 0 : task!.join("")
    
    return ( 
        <SC.DisplayCon>
            <p>{displayTaks}</p>
        </SC.DisplayCon>
     );
}
 
export default Display;