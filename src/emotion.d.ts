import "@emotion/react";
import { Theme as MyTheme } from "./utils/types";

declare module "@emotion/react" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface Theme extends MyTheme {}
}