import React from 'react';
import styled, { css } from 'styled-components';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useRef } from 'react';

const Container = styled.div`
  max-width: 1272px;
  width: 100%;
  margin-inline: auto;
`;

const Section = styled.section`
  color: #fff;
  min-height: 350px;
  padding: 90px 15px;

  display: flex;
  flex-direction: column;
  justify-content: center;

  ${(props) =>
    props.$dummy &&
    css`
      background-color: teal;
      text-align: center;
    `}

  ${(props) =>
    props.$horizontal &&
    css`
      color: #000;
      min-height: 100vh;
      overflow-x: hidden;
      text-align: center;

      & ${Container} {
        border: 3px solid red;
        overflow: hidden;
      }

      & h2 {
        font-size: 60px;
      }

      & ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-wrap: nowrap;
        gap: 64px;
      }

      & ul li {
        flex-shrink: 0;
        width: 288px;
        aspect-ratio: 1;
        background-color: blue;
      }
    `}

    ${(props) =>
    props.$gsapLr &&
    css`
      background-color: firebrick;
      padding: 100px 15px;
      overflow: hidden;

      & ${Container} {
        display: grid;
        place-items: center;
        grid-template-columns: repeat(2, 1fr);
        gap: 60px;
      }
    `}
`;

const Pinned = () => {
  const animeRef = useRef(null);
  const LrRef = useRef(null);

  useGSAP(
    () => {
      const container = animeRef.current.querySelector('.container');
      const list = animeRef.current.querySelector('ul');

      gsap.to(list, {
        x: () => container.clientWidth - list.scrollWidth,
        duration: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: animeRef.current,
          start: 'top top',
          end: `+=${list.scrollWidth - container.clientWidth}`,
          pin: true,
          // pinSpacing: false,
          scrub: true,
          invalidateOnRefresh: true,
          markers: true,
        },
      });
    },
    { scope: animeRef },
  );

  useGSAP(
    () => {
      let LrTl = gsap
        .timeline()
        .from('.left', {
          duration: 1,
          autoAlpha: 0,
          xPercent: -5,
        })
        .from(
          '.right',
          {
            autoAlpha: 0,
            xPercent: 5,
            duration: 1,
          },
          '-=1',
        );
      ScrollTrigger.create({
        trigger: LrRef.current,
        start: 'top 90%',
        toggleActions: 'play none none reverse',
        animation: LrTl,
        markers: {
          indent: 200,
          startColor: 'fuchsia',
          endColor: 'fuchsia',
        },
      });
    },
    { scope: LrRef },
  );
  return (
    <div>
      <Section $dummy>
        <div className="container">
          <h1>첫 번째 섹션</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deleniti,
            mollitia?
          </p>
        </div>
      </Section>
      <Section $horizontal ref={animeRef}>
        <Container className="container">
          <h2>수평 컨테이너 스크롤</h2>
          <ul>
            <li>Item</li>
            <li>Item</li>
            <li>Item</li>
            <li>Item</li>
            <li>Item</li>
            <li>Item</li>
            <li>Item</li>
          </ul>
        </Container>
      </Section>
      <Section $gsapLr ref={LrRef}>
        <Container>
          <h1 className="left">Gsap Left To Right</h1>
          <p className="right">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
            sapiente.
          </p>
        </Container>
      </Section>
    </div>
  );
};

export default Pinned;
