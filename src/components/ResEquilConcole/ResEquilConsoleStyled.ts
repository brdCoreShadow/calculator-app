import styled from "@emotion/styled";

export const MainCon = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;

  & > button {
    width: 133px;

    padding-top: 12px;
    padding-bottom: 12px;

    text-align: center;
    text-transform: uppercase;

    font-size: 20px;
    letter-spacing: -0.33px;
    font-weight: ${({ theme }) => theme.weight.bold};

    border-radius: 6px;

    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

    transition: opacity 0.3s;

    &:hover,
    &:focus,
    &:active {
      cursor: pointer;

      opacity: 0.7;

      transition: opacity 0.3s;
    }

    @media (min-width: 1280px){
        width: 50%;
    }
  }

  & > button:first-of-type {
    margin-right: 12px;

    color: ${({ theme }) => theme.colors.resDelCol};

    background-color: ${({ theme }) => theme.colors.resDelBg};
  }

  & > button:last-of-type {
    color: ${({ theme }) => theme.colors.equelCol};

    background-color: ${({ theme }) => theme.colors.equelBg};
  }
`;
