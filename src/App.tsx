import * as SC from "./AppStyled";

import { useThemeContext } from "./hooks/useThemeContext";

import Logo from "./components/Logo/Logo";
import Header from "./layouts/Header/Header";
import firstTheme from "./utils/styles/firstTheme";
import secondTheme from "./utils/styles/secondTheme";
import thirdTheme from "./utils/styles/thirdTheme";
import * as EmotionReact from "@emotion/react";
import ThemeConsole from "./components/ThemeConsole/ThemeConsole";
import SharedLayout from "./layouts/SharedLayout/SharedLayout";
import Display from "./components/Display/Display";
import Calculator from "./components/Calculator/Calculator";
import { useState } from "react";

export const App: React.FC = () => {
const [task, setTask] = useState<string []>([])

  const { theme } = useThemeContext();
  const { ThemeProvider } = EmotionReact;

  let commonTheme;

  if (theme === "first") {
    commonTheme = firstTheme;
  } else if (theme === "second") {
    commonTheme = secondTheme;
  } else {
    commonTheme = thirdTheme;
  }

const handleTask = (content: string) => {
  setTask(prev => {
    if (!prev) {
      return [content]; 
    }
    return [...prev, content];
  });
};

const handleDelTask = () => {
  setTask(prev => prev.filter((_, i) => i !== prev.length - 1));

}

  return (
    <ThemeProvider theme={commonTheme}>
      <SC.AppCon>
        <Header>
          <Logo />
          <ThemeConsole/>
        </Header>
        <SharedLayout>
          <Display task={task}/>
          <Calculator handleTask={handleTask} handleDelTask={handleDelTask}/>
        </SharedLayout>
      </SC.AppCon>
    </ThemeProvider>
  );
};

export default App;
