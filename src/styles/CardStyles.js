import styled from "styled-components";

export const Card = styled.div`
  padding: 2rem;
  border-radius: 1rem;
  box-sizing: border-box;
  height: 650px; /* the photo beside it */
  border: 2px solid #fff;
  color: #fff;
  position: relative;

  @media (max-width: 710px) {
    height: auto;
  }
`;

export const Icons = styled.div`
  display: flex;
  font-size: 2rem;

  i {
    margin-right: 2rem;
  }
`;
