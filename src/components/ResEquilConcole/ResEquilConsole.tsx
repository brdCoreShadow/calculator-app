import { ICalculator } from "@/utils/types";
import * as SC from "./ResEquilConsoleStyled"

const ResEquilConsole:React.FC<Partial <ICalculator>> = ({handleReset, handleEquil}) => {

const reset = () => {
    handleReset!()
}

const equil = () => {
    handleEquil!()
}

    return ( 
        <SC.MainCon>
            <button onClick={reset}>reset</button>
            <button onClick={equil}>=</button>
        </SC.MainCon>
     );
}
 
export default ResEquilConsole;