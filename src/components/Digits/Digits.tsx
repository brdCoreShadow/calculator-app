import { ICalculator } from "@/utils/types";
import * as SC from "./DigitsStyled";

const Digits: React.FC<Partial<ICalculator>> = ({
  handleTask,
  handleDelTask,
}) => {
  const clickTask = (evt: React.MouseEvent<HTMLButtonElement>) => {
    const task = evt.currentTarget.dataset.content as string;

    handleTask!(task);
  };

const del = () => {
    handleDelTask!()
}

  return (
    <SC.DigitsList>
      <li>
        <button data-content="7" onClick={clickTask}>
          7
        </button>
      </li>
      <li>
        <button data-content="8" onClick={clickTask}>
          8
        </button>
      </li>
      <li>
        <button data-content="9" onClick={clickTask}>
          9
        </button>
      </li>
      <li>
        <button onClick={del}>del</button>
      </li>
      <li>
        <button data-content="4" onClick={clickTask}>
          4
        </button>
      </li>
      <li>
        <button data-content="5" onClick={clickTask}>
          5
        </button>
      </li>
      <li>
        <button data-content="6" onClick={clickTask}>
          6
        </button>
      </li>
      <li>
        <button data-content="+" onClick={clickTask}>
          +
        </button>
      </li>
      <li>
        <button data-content="1" onClick={clickTask}>
          1
        </button>
      </li>
      <li>
        <button data-content="2" onClick={clickTask}>
          2
        </button>
      </li>
      <li>
        <button data-content="3" onClick={clickTask}>
          3
        </button>
      </li>
      <li>
        <button data-content="-" onClick={clickTask}>
          -
        </button>
      </li>
      <li>
        <button data-content="." onClick={clickTask}>
          .
        </button>
      </li>
      <li>
        <button data-content="0" onClick={clickTask}>
          0
        </button>
      </li>
      <li>
        <button data-content="/" onClick={clickTask}>
          /
        </button>
      </li>
      <li>
        <button data-content="*" onClick={clickTask}>
          x
        </button>
      </li>
    </SC.DigitsList>
  );
};

export default Digits;
