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

export const App: React.FC = () => {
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



  return (
    <ThemeProvider theme={commonTheme}>
      <SC.AppCon>
        <Header>
          <Logo />
          <ThemeConsole/>
        </Header>
        <SharedLayout>
          <Display/>
        </SharedLayout>
      </SC.AppCon>
    </ThemeProvider>
  );
};

export default App;
