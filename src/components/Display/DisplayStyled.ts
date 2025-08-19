import styled from "@emotion/styled";

export const DisplayCon = styled.div`
width: 100%;

margin-bottom: 24px;

padding-top: 28px;
padding-bottom: 22px;
padding-right: 24px;

text-align: right;

background-color: ${({theme}) => theme.colors.display};

border-radius: 10px;

& > p{
    font-size: 40px;
    font-weight: ${({theme}) => theme.weight.bold};
    letter-spacing: -0.67px;

    color: ${({theme}) => theme.colors.logo}
}
`