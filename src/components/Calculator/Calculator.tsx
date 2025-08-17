import { ICalculator } from "@/utils/types";
import Digits from "../Digits/Digits";
import * as SC from "./CalculatorStyled";

const Calculator: React.FC<Partial <ICalculator>> = ({handleTask, handleDelTask}) => {
  return (
    <SC.CalculatorCon>
      <Digits handleTask={handleTask} handleDelTask={handleDelTask}/>
    </SC.CalculatorCon>
  );
};

export default Calculator;
