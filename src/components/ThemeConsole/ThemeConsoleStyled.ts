import { IBtnStyled } from "@/utils/types";
import styled from "@emotion/styled";

export const ThemeConsoleCon = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;

  & > h5 {
    margin-right: 26px;

    text-transform: uppercase;

    font-size: 12px;
    font-weight: ${({ theme }) => theme.weight.bold};
    letter-spacing: 1px;

    color: ${({ theme }) => theme.colors.logo};
  }
`;

export const List = styled.ul`
  display: flex;
  flex-direction: row;
  align-items: center;

  & > li:nth-of-type(1) {
    & > button {
      border-top-left-radius: 12px;
      border-bottom-left-radius: 12px;
    }
  }

  & > li:nth-of-type(3) {
    & > button {
      border-top-right-radius: 12px;
      border-bottom-right-radius: 12px;
    }
  }
`;

export const Item = styled.li`
  text-align: center;

  & > p {
    margin-bottom: 6px;

    font-size: 12px;
    font-weight: ${({ theme }) => theme.weight.bold};

    color: ${({ theme }) => theme.colors.logo};
  }
`;

export const ConsoleBtn = styled.button<IBtnStyled>`
  position: relative;

  width: 24px;
  height: 26px;

  background-color: ${({ theme }) => theme.colors.consoleBg};

  &:before {
    position: absolute;

    top: 50%;
    left: 50%;

    transform: translate(-50%, -50%);

    display: ${({ isClicked }) => (isClicked ? "inline-block" : "none")};

    width: 16px;
    height: 16px;

    content: "";

    background-color: ${({theme}) => theme.colors.clicked};

    border-radius: 50%;
  }

  &:hover,&:focus,&:active{
    cursor: pointer;
  }
`;
