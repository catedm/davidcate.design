import styled from "styled-components";

export const Button = styled.button`
  background: transparent;
  border-top-left-radius: 1rem;
  border-bottom-right-radius: 1rem;
  width: 180px;
  height: 60px;
  cursor: pointer;
  border: 2px solid #fff;
  transition: 0.4s ease-in-out;

  @media (max-width: 710px) {
    width: 100%;
  }

  &:hover {
    background: #fff;

    span {
      color: #07080c;
    }
  }
  &:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
  }

  span {
    color: #fff;
    font-family: "Rubik", sans-serif;
    transition: 0.4s ease-in-out;
    font-size: 19px;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 710px) {
    flex-direction: column;
    gap: 0.5rem;
  }
`;
