import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger.js';
import styled from 'styled-components';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import TrainImg from './assets/blackout.jpg';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Section = styled.section`
  height: 1000vh;
  position: relative;
  background: #ccc;
`;

const StickyContainer = styled.div`
  height: 100vh;
  position: sticky;
  top: 0;
  //아래의 옵션은 패럴렉스 효과를 위해, 내부의 백그라운드 컨테이너를 잘라서 ypercent 조정값으로만 스크롤 되도록 하기 위함
  overflow: hidden;
  isolation: isolate;
`;

const BackgroundContainer = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
  pointer-events: none;
`;

const BackgroundLayer = styled.div`
  position: absolute;
  inset: -20% 0;
  background-image: url(${TrainImg});
  background-size: cover;
  background-position: center;
`;

const LandBlock = styled.div`
  font-family: 'Impact', sans-serif;
  position: relative;
  z-index: 1; //꾸밈요소 추가에 필요/텍스트 앞에 배치
  /* top: 10vh; */
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  /* background: #ccc; */

  & .font-block {
    width: 50%;
    font-size: 5.95rem;
    font-weight: 600;
    line-height: 0.95;
    letter-spacing: 2px;
    transform-origin: 0%;
    color: #630a0a;
    text-shadow: -1px 1px 0 #ccc;
  }
  & .font-block:nth-of-type(1) {
    transform: rotate(10deg);
    span:nth-of-type(1) {
      font-size: 0.775em;
    }
  }

  & .font-block:nth-of-type(2) {
    transform: rotate(-10deg);
    span:nth-of-type(1) {
      text-shadow: 1px -1px 0 #ccc;
    }
  }

  & .font-line {
    position: absolute;
    //absolute 적용이 생각과는 다르게 되고있는 것 같은데
    //원했던 위치는 일단 맞으니까 넘어가겠음
    width: 18rem;
    height: 1px;
    background: #ededed;
  }
  & .font-line:nth-of-type(2) {
    /* top: 6rem; */
  }

  & .font-block:nth-of-type(3) {
    /* position: relative;  */
    padding: 0;
  }

  & .font-block:nth-of-type(4) {
    transform: rotate(3deg);
    /* z-index: 3; */
    span:nth-of-type(1) {
      font-size: 0.75em;
    }
    span:nth-of-type(2) {
      font-size: 1.25em;
    }
  }

  & .font-block:nth-of-type(5) {
    transform: rotate(-5deg);
    z-index: 2;
    span:nth-of-type(1) {
      text-shadow: -1px 1px 0 #ccc;
    }
    span:nth-of-type(2) {
      font-size: 0.75em;
    }
    span:nth-of-type(3) {
      text-shadow: 1px -1px 0 #ccc;
    }
    span:nth-of-type(4) {
      text-shadow: -1px -1px 0 #ccc;
    }
  }
  & .font-block:nth-of-type(6) {
    transform: rotate(5deg) translateY(-1rem);
  }

  & .font-block span {
    /* text-align: center; */
  }
`;

const ScrollEffect = () => {
  const animeRef = useRef(null);

  useGSAP(
    () => {
      //각 font-item의 translate 조정해서 각자 살짝 옆에서 나타나도록
      // const $fontBlock = document.querySelector('.font-block:nth-of-type(3)');
      //3번째 폰트블럭에 active를 넣어서 border-top,bottom 조절해볼까 했는데, 그냥 div로 라인 만들기가 더 나은 듯함.
      gsap.from(['.font-item', '.font-line'], {
        autoAlpha: 0,
        stagger: 0.2,
        xPercent: (index, target) => Number(target.dataset.x ?? -5),
        ease: 'none',
        scrollTrigger: {
          trigger: animeRef.current,
          start: 'top -400%',
          end: 'top -800%',
          scrub: 1,
          // markers: true,
          // onEnter: (self) => {
          //   if (self.isActive === true) {
          //     $fontBlock.classList.add('active');
          //   }
          // },
          // onEnterBack: (self) => {
          //   if (self.isActive === true) {
          //     $fontBlock.classList.remove('active');
          //   }
          // },
        },
      });
      //Parallax Effect 연습을 위해 이렇게 박아놓음
      gsap.fromTo(
        '.bg-layer',
        { yPercent: 10 },
        {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: animeRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          },
        },
      );
    },
    { scope: animeRef },
  );
  return (
    <Section ref={animeRef}>
      <StickyContainer>
        <BackgroundContainer>
          <BackgroundLayer className="bg-layer" />
        </BackgroundContainer>
        <LandBlock>
          <div className="font-block">
            <div className="font-item" data-x="-10">
              <span>i</span>F
            </div>
          </div>
          <div className="font-block">
            <div className="font-item" data-x="10">
              I<span>T</span>'s
            </div>
          </div>
          <div className="font-block">
            <div className="font-line" data-x="-10"></div>
            <div className="font-item" data-x="-10">
              OLD,
            </div>
            <div className="font-line" data-x="-10"></div>
          </div>
          <div className="font-block">
            <div className="font-item" data-x="10">
              <span>I</span> <span>D</span>oN'T
            </div>
          </div>
          <div className="font-block">
            <div className="font-item" data-x="-10">
              <span>W</span>
              <span>A</span>
              <span>N</span>
              <span>T</span>
            </div>
          </div>
          <div className="font-block">
            <div className="font-item" data-x="10">
              IT.
            </div>
          </div>
        </LandBlock>
      </StickyContainer>
    </Section>
  );
};

export default ScrollEffect;
