import React, { useRef } from "react";
import styled, { css } from "styled-components";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Box = styled.div`
  width: 200px;
  height: 200px;
  border-radius: 8px;
  background: linear-gradient(to left, black, rgba(0, 0, 0, 0.3));
  display: flex;
  justify-content: center;
  align-items: center;
  ${(props) =>
    props.$red &&
    css`
      background: linear-gradient(to left, red, rgba(0, 0, 0, 0.3));
    `}
  ${(props) =>
    props.$blue &&
    css`
      background: linear-gradient(to left, blue, rgba(0, 0, 0, 0.3));
    `}
`;

const Container = styled.div`
  margin-top: 3rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const GsapTl = () => {
  const animeRef = useRef(null);
  useGSAP(
    () => {
      let tl = gsap.timeline({
        repeat: 2,
        repeatDelay: 1,
        yoyo: true, //결국 처음으로 돌아가서 다시 실행하는데 yoyo를 설정하면 부드럽게 되감기 이후에 다시 실행을 진행함.
        ease: "elastic",
      });
      tl.to(".red", { duration: 1, x: 100 });
      tl.to(".black", { duration: 3, x: 300 }, "1"); //정확히 1초지점에서 움직이기
      //tl.addLabel("intro", 2) //이렇게 해서 Timeline의 정확한 2초 지점에 intro 라는 label을 만들 수 있다.
      tl.to(".blue", { duration: 2, x: -300 });
      tl.to(".blue", { duration: 1, x: 0, rotation: 360 }); //x는 transform: translateX(0)으로 다시 만들겠다고 말하는 거랑 같은 거. 위에서는 -300해놓았으니 300만큼 다시 움직이게됨
    },
    {
      scope: animeRef,
    },
  );
  return (
    <Container ref={animeRef}>
      <Box $red className="red">
        +100px 1초
      </Box>
      <Box className="black">+300 3초</Box>
      <Box $blue className="blue">
        -300 2초
      </Box>
    </Container>
  );
};

export default GsapTl;
