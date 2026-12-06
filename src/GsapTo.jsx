// import { useEffect } from "react";
import styled, { css } from "styled-components";
import gsap from "gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

const Box = styled.div`
  width: 100px;
  height: 100px;
  display: inline-block;
  & + & {
    margin-left: 10px;
  }
  ${(props) =>
    props.$green &&
    css`
      background: linear-gradient(to left, green, rgba(0, 255, 0, 0.3));
    `}
  ${(props) =>
    props.$red &&
    css`
      background: linear-gradient(to left, red, rgba(255, 0, 0, 0.3));
    `}
`;
function GsapTo() {
  const animeRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".box",
        {
          x: 0,
          autoAlpha: 0,
        },
        {
          x: 200,
          autoAlpha: 1,
          duration: 2,
        },
      );
      gsap.to(".rotate", {
        rotation: 720,
        duration: 2,
        delay: 2, //앞 애니메이션이 2초동안 진행인데, 4초 딜레이면 2초 뒤에 재생됨
      });
    },
    { scope: animeRef },
  );
  //   gsap.to(animeRef.current, { rotation: 27, x: 100, duration: 1 });
  return (
    <div ref={animeRef} style={{ display: "flex", justifyContent: "center" }}>
      <Box $green className="box"></Box>
      <Box $red className="box rotate"></Box>
      <Box $blue className=""></Box>
    </div>
  );
}

export default GsapTo;
