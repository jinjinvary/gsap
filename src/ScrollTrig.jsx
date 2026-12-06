import React, { useRef } from "react";
import ScrollTrigger from "gsap/ScrollTrigger";
import styled, { css } from "styled-components";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Box = styled.div`
  width: 100px;
  height: 100px;
  color: black;
  position: absolute;
  left: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 4px;
  z-index: 1;
  opacity: 0.7;
  &.active {
    outline: 5px dashed #ededed;
  }

  ${(props) =>
    props.$purple &&
    css`
      background-color: purple;
      top: 200px;
    `}

  ${(props) =>
    props.$green &&
    css`
      background-color: green;
      top: 800px;
    `}

    ${(props) =>
      props.$orange &&
      css`
        background-color: orange;
        top: 1000px;
        z-index: 2;
      `}

    ${(props) =>
      props.$ghost &&
      css`
        top: 1000px;
        background-color: #444;
      `}
`;

const Line = styled.div`
  width: 2px;
  height: 3000px;
  position: absolute;
  left: 600px;
  top: 0px;
  /*   visibility: hidden; */
  background-color: #777;
`;

const Body = styled.div`
  background-color: #222;
  background-image:
  /* 이게 왜 격자무늬가 되는지는 나중에 조금 더 알아볼 필요가 있음 */
    linear-gradient(rgba(255, 255, 255, 0.07) 2px, transparent 2px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.07) 2px, transparent 2px),
    linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size:
    100px 100px,
    100px 100px,
    20px 20px,
    20px 20px;
  background-position:
    -2px -2px,
    -2px -2px,
    -1px -1px,
    -1px -1px;
  width: 100vw;
  height: 3000px;
`;

const ScrollTrig = () => {
  const animeRef = useRef(null);
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".b",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        markers: true,
        id: "scrub",
      },
    });
    tl.to(".b", {
      duration: 1,
      x: 400,
      rotation: 360,
    }).to(".b", {
      duration: 2,
      scale: 2,
    });

    //tween 이나 timeline을 ScrollTrigger에 나중에 붙일 수도 있다.
    const anim = gsap.to(".c", {
      x: 400,
      rotation: 360,
      duratoin: 3,
    });
    ScrollTrigger.create({
      trigger: ".c",
      animation: anim,
      markers: true,
      start: "top center",
      end: "top 100px",
      toggleClass: "active",
      pin: true,
      scrub: 1,
    });

    const ghostAnim = gsap.to(".ghost", {
      x: 400,
      rotation: 360,
      duration: 3,
    });
    ScrollTrigger.create({
      trigger: ".ghost",
      animation: ghostAnim,
      start: "top center",
      end: "top 100px",
      pin: true,
      scrub: 4,
    });
  }, animeRef);
  return (
    <Body>
      <div ref={animeRef}>
        <Box $purple className="a">
          a
        </Box>
        <Box $green className="b">
          b
        </Box>
        <Box $orange className="c">
          c
        </Box>
        <Box $ghost className="ghost">
          잔상
        </Box>
        <Line />
      </div>
    </Body>
  );
};

export default ScrollTrig;
