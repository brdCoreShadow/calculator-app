import { ICalculator } from "@/utils/types";
import Digits from "../Digits/Digits";
import * as SC from "./CalculatorStyled";
import ResEquilConsole from "../ResEquilConcole/ResEquilConsole";

const Calculator: React.FC<Partial <ICalculator>> = ({handleTask, handleDelTask, handleReset, handleEquil}) => {
  return (
    <SC.CalculatorCon>
      <Digits handleTask={handleTask} handleDelTask={handleDelTask}/>
      <ResEquilConsole handleReset={handleReset} handleEquil={handleEquil}/>
    </SC.CalculatorCon>
  );
};

export default Calculator;
