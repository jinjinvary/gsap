import { gsap, ScrollTrigger, useGSAP } from './lib/gsap.js';
import styles from './SecondScroll.module.scss';
import cn from 'classnames/bind';
import { useRef } from 'react';
import Expic from './assets/blackout.jpg';

const cx = cn.bind(styles);

const SecondScroll = () => {
  const pinRef = useRef(null);
  const textRef = useRef(null);

  const horizontalRef = useRef(null);

  const parallaxRef = useRef(null);
  const text2Ref = useRef(null);

  useGSAP(
    () => {
      // 2. 텍스트 고정
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: 'top top',
        end: 'bottom top',
        pin: textRef.current,
        pinSpacing: false,
        markers: true,
        scrub: 1,
      });
    },
    { scope: pinRef },
  );

  useGSAP(
    () => {
      const Container = horizontalRef.current.querySelector(
        `.${cx('container')}`,
      );
      const hContainer = horizontalRef.current.querySelector(
        `.${cx('horizontal-container')}`,
      );
      gsap.to(hContainer, {
        x: () => Container.clientWidth - hContainer.scrollWidth - 16,
        ease: 'none',
        duration: 10,
        scrollTrigger: {
          trigger: horizontalRef.current,
          start: 'top top',
          end: () => `+=${hContainer.scrollWidth - Container.clientWidth - 16}`,
          scrub: true,
          pin: horizontalRef.current, //true
          invalidateOnRefresh: true,
          markers: true,
        },
      });
    },
    { scope: horizontalRef },
  );

  useGSAP(
    () => {
      const img = parallaxRef.current.querySelector('img');
      const container = img.parentElement;

      const tl = gsap.timeline({
        defaults: { ease: 'none', duration: 1 },
      });
      tl.to(img, {
        y: () => -(img.offsetHeight - container.clientHeight),
        //지금 보이는 부분에서 시작하여 안 보이는 부분까지 진행
        //해당 수치만큼 위로 올린다는 의미임
      }).fromTo(
        text2Ref.current,
        { y: () => -container.clientHeight * 0.2 },
        //해당 수치만큼 위에서 아래로 글자가 움직임. 글자는 천천히 움직이는 것처럼 보임
        { y: 0 },
        0,
      );

      ScrollTrigger.create({
        animation: tl,
        trigger: parallaxRef.current,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true,
        markers: {
          indent: 200,
          startColor: 'black',
          endColor: 'black',
        },
      });
    },
    { scope: parallaxRef },
  );

  return (
    <div>
      <section className={cx('section', 'first')} ref={pinRef}>
        <div className={cx('container')}>
          <div ref={textRef}>
            <h1>첫 번째 섹션</h1>
            <p>
              섹션 자체에 Pin을 설정하여 슬라이드 쇼로 넘어가듯이 구성할
              것입니다.
            </p>
          </div>
        </div>
      </section>
      <section className={cx('section', 'second')} ref={horizontalRef}>
        <div className={cx('container')}>
          <h2>두 번째 섹션</h2>
          <p>horizontal을 구성하도록 하겠습니다.</p>
          <div className={cx('horizontal-container')}>
            {Array(15)
              .fill(null)
              .map((v, i) => (
                <div key={i} className={cx('item')}>
                  item{i}
                </div>
              ))}
          </div>
        </div>
      </section>
      <section className={cx('section', 'third')} ref={parallaxRef}>
        <div className={cx('container')}>
          <img src={Expic} alt="기차이미지" />
          <div ref={text2Ref}>
            <h2>세 번째 섹션</h2>
            <p>
              마지막은 패럴렉스 이펙트를 보여주고 배경은 빠르게 움직이지만
              글자는 천천히 움직이도록 하겠습니다.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SecondScroll;
