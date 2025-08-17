import styled from "@emotion/styled";

export const DigitsList = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 13px;

 

  & > li {
    padding-top: 13px;
    padding-bottom: 11px;
    padding-left: 10px;
    padding-right: 10px;

    text-align: center;
    align-content: center;

    background-color: ${({ theme }) => theme.colors.btnBg};

    border-radius: 6px;

    & > button {
      width: 100%;
      height: 100%;

      font-size: 32px;
      letter-spacing: -0.53px;
      font-weight: ${({ theme }) => theme.weight.bold};

      color: ${({ theme }) => theme.colors.btnCol};

      background-color: transparent;

      &:hover,
      &:focus,
      &:active {
        cursor: pointer;
      }
    }

    &:nth-of-type(4) {
      background-color: ${({ theme }) => theme.colors.resDelBg};

      & > button {
        text-transform: uppercase;

        font-size: 20px;
        letter-spacing: -0.33px;

        color: ${({ theme }) => theme.colors.resDelCol};

        background-color: transparent;

        &:hover,
        &:focus,
        &:active {
          cursor: pointer;

          opacity: 0.7;
        }
      }
    }
  }
`;
