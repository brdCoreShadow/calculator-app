import styled from "@emotion/styled";

export const AppCon = styled.div`
  min-width: 325px;
  height: 100vh;

  align-content: center;

  background-color: ${({ theme }) => theme.colors?.body};

  @media (min-width: 1280px) {
    max-width:100%;

    align-content: center;

    margin-left: auto;
    margin-right: auto;
  }
`;
