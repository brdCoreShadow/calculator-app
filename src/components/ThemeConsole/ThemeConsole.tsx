import { useThemeContext } from "@/hooks/useThemeContext";
import * as SC from "./ThemeConsoleStyled";

const ThemeConsole: React.FC = () => {
  const { theme, toggle } = useThemeContext();

  const toggleTheme = (evt: React.MouseEvent<HTMLButtonElement>) => {
    const clicked = evt.currentTarget.dataset.theme as
      | "first"
      | "second"
      | "third";

    toggle(clicked);
  };

  return (
    <SC.ThemeConsoleCon>
      <h5>theme</h5>
      <SC.List>
        <SC.Item>
          <p>1</p>
          <SC.ConsoleBtn
            type="button"
            onClick={toggleTheme}
            data-theme="first"
            isClicked={theme === "first" && true}
          >
            
          </SC.ConsoleBtn>
        </SC.Item>
        <SC.Item>
          <p>2</p>
          <SC.ConsoleBtn
            type="button"
            onClick={toggleTheme}
            data-theme="second"
            isClicked={theme === "second" && true}
          >
            
          </SC.ConsoleBtn>
        </SC.Item>
        <SC.Item>
          <p>3</p>
          <SC.ConsoleBtn
            type="button"
            onClick={toggleTheme}
            data-theme="third"
            isClicked={theme === "third" && true}
          >
            
          </SC.ConsoleBtn>
        </SC.Item>
      </SC.List>
    </SC.ThemeConsoleCon>
  );
};

export default ThemeConsole;
