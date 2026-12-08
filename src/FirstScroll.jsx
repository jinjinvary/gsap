import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger.js';
import styled from 'styled-components';
import ExPic from './assets/hero.png';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Body = styled.div`
  font:
    16px/1.5 Helvetica,
    Helvetica Neue,
    Arial;

  & .footer-container {
    text-align: center;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
    background-color: #06060d;

    & h3 {
      margin: 0;
      padding: 20px 0;
      font-weight: normal;
    }

    & a {
      color: rgba(255, 255, 255, 0.5);
    }
  }
`;

const Wrapper = styled.footer`
  width: 80%;
  max-width: none;
  margin: 0 10%;
`;

const Main = styled.div`
  display: block;
  position: relative;
  background: #fff;
  /* margin: 1rem 0 0 0; */
`;

const Intro = styled.div`
  height: 100vh;
  background: linear-gradient(20deg, hsl(134, 60%, 65%), hsl(-171, 64%, 60%));
  text-align: center;
  color: #fff;

  position: relative;

  & img {
    display: inline-block;
  }

  & .content {
    position: absolute;
    /* 왜 이것만 absolute 로 뒀을까??? */
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 20px;
    color: #262626;
  }
`;

const H1 = styled.h1`
  font-size: 2em;
  margin: 0.67em 0;
  font-family: 'OpenSans-Light', Tahoma, 'Helvetica Neue', sans-serif;
`;

const Project = styled.div`
  text-align: center;
  padding: 200px 0;
  border-bottom: 1px #ebebeb solid;
  & img {
    width: 180px;
    height: 180px;
    display: inline-block;
  }
  & p {
    max-width: 300px;
    margin: 0 auto;
    color: #294d67;
  }
  &:nth-of-type(1) h2 {
    color: #3db3ce;
  }
  &:nth-of-type(2) h2 {
    color: #75c695;
  }
  &:nth-of-type(3) h2 {
    color: #f5876f;
  }
`;

const Design = styled.div`
  width: 100%;
  height: 100vh;
  overflow: clip;
  padding: 150px 0;
  color: #fff;
  position: relative;
  overflow: hidden;
  background-color: #000;
  margin: 0 auto;
  text-align: center;
`;

const Background = styled.div`
  background: url('https://images.unsplash.com/photo-1496629062893-b0f566065d44?crop=entropy&cs=srgb&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE2ODYxNjM1NDJ8&ixlib=rb-4.0.3&q=85')
    no-repeat;
  background-size: cover;
  position: absolute;
  width: 100%;
  height: 150%;
  top: 0;
  z-index: 1;
  opacity: 0.7;
`;

const ContentWrapper = styled.div`
  width: 90%;
  margin: 0 auto;
  max-width: 1140px;
  position: relative;
  z-index: 2;
`;

const FirstScroll = () => {
  const animeRef = useRef(null);
  const introRef = useRef(null);

  useGSAP(
    () => {
      const projects = gsap.utils.toArray('.project');
      projects.forEach((project) => {
        gsap.from(project, {
          opacity: 0,
          yPercent: 5,
          scrollTrigger: {
            trigger: project.querySelector('img'),
            start: 'top bottom-=100',
            end: 'top center',
            toggleActions: 'play none none reverse',
            onToggle: () => {
              console.log('toogle');
            },
            markers: true,
          },
        });
      });

      // 패럴렉스 효과 넣기
      const parallaxTl = gsap.timeline({
        ease: 'none',
        scrollTrigger: {
          trigger: '.designContainer',
          start: 'top bottom+=100',
          end: 'bottom center',
          scrub: 0.5,
          markers: true,
        },
      });
      parallaxTl
        .from(
          '.contentWrapper',
          {
            duration: 1,
            autoAlpha: 0,
          },
          0.4,
        )
        .from(
          '.bcg',
          {
            duration: 1,
            yPercent: -100,
          },
          0,
        );
    },
    { scope: animeRef },
  );

  useGSAP(
    () => {
      // Pinning Effect
      gsap.to([' h1', ' p'], {
        //.content를 안 붙이면 다른 h1이랑 p도 사라짐. 근데 컨테이너 정해놓았는데 왜 그런거임?
        //{scope: }와 같이 객체 리터럴로 전달하지 않아서, useGSAP(callback, config)의 config를 그냥 전달해버린거임 요소 자체로. 챗지피티가 처음에는 이렇게 해도 된다고 햇는데 안 되는 것 같음.
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.content',
          start: 'top top+=5%',
          end: 'bottom top',
          pin: true,
          scrub: true,
          markers: true,
        },
      });
    },
    { scope: introRef },
  );

  useGSAP();
  return (
    <Body>
      <Intro ref={introRef}>
        <div className="content">
          <img src={ExPic} alt="img1" />
          <H1>기본</H1>
          <p>
            GSAP 스크롤 트리거 API 의 기본을 알려줄 수 있는 짧고 굵직한 스크롤
            트리거 예시입니다.
          </p>
        </div>
      </Intro>
      <Main ref={animeRef}>
        <Design className="designContainer">
          <Background className="bcg" />
          <ContentWrapper className="contentWrapper">
            <h1>parallax effect</h1>
            <p>패럴렉스 이펙트입니다.</p>
          </ContentWrapper>
        </Design>
        <Project className="project">
          <img src={ExPic} alt="img2" />
          <h2>프로젝트 01</h2>
          <p className="info">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem,
            aliquid.
          </p>
        </Project>
        <Project className="project">
          <img src={ExPic} alt="img3" />
          <h2>프로젝트 02</h2>
          <p className="info">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. In, nemo!
          </p>
        </Project>
        <Project className="project">
          <img src={ExPic} alt="img4" />
          <h2>프로젝트 03</h2>
          <p className="info">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam,
            nobis eius!
          </p>
        </Project>
      </Main>
      {/* main 끝 */}
      <div className="footer-container">
        <Wrapper>
          <h3>
            2020 &copy; <a href="https://www.naver.com">어쩌구저쩌구.net</a> |
            &nbsp;
            <a href="https://www.naver.com" rel="noreferer">
              @jinjinvary
            </a>
            | 즉각적인 애니메이션을 만들어봐요!
          </h3>
        </Wrapper>
      </div>
    </Body>
  );
};

export default FirstScroll;
