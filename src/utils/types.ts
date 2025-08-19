export interface IChildProps {
    children: React.ReactNode;
}

export type ThemeMode = "first" | "second" | "third";

export interface IThemeContext {
  theme: ThemeMode;
  toggle: (clicked:ThemeMode) => void;
}

export interface IBtnStyled {
    isClicked: boolean;
}

export interface Theme {
  theme: ThemeMode;      
   weight: {
      thin: string;
      extraLight: string;
      light: string;
      regular: string;
      medium: string;
      semiBold: string;
      bold: string;
      extraBold: string;
      black: string;
    };
    colors: {
      body: string;
      logo: string;
      btnCol: string;
      btnBg:string;
      resDelCol: string;
      resDelBg: string;
      equelCol: string;
      equelBg: string;
      consoleBg:string;
      clicked:string;
      display:string;
    };
}

export interface ICalculator {
    handleTask: (content:string)=>void;
    task:string[];
    handleDelTask:()=>void;
    calculated:number;
    handleReset:()=>void;
    handleEquil:()=>void;
}