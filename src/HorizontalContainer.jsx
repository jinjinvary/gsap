import { gsap, ScrollTrigger, useGSAP } from './lib/gsap';
import { useRef } from 'react';
import styles from './HorizontalContainer.module.scss';
import classnames from 'classnames/bind';

const cx = classnames.bind(styles);

const HorizontalContainer = () => {
  const animeRef = useRef(null);

  useGSAP(
    () => {
      let sections = gsap.utils.toArray(`.${cx('panel')}`);
      let scrollTween = gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: 'none', //이부분이 중요함!
        scrollTrigger: {
          trigger: animeRef.current,
          pin: true,
          scrub: 0.1,
          end: '+=3000',
          //snap: directionalSnap(1 / (sections.length - 1)),
        },
      });

      gsap.set(`.${cx('box-1')}`, { y: 100 });
      ScrollTrigger.defaults({
        markers: { startColor: 'white', endColor: 'white' },
      });

      //red section
      gsap.to('.box-1', {
        y: -130,
        duration: 2,
        ease: 'elastic',
        scrollTrigger: {
          trigger: `.${cx('box-1')}`,
          containerAnimation: scrollTween,
          start: 'left center',
          toggleActions: 'play none none reset',
          id: '1',
        },
      });

      //gray section
      gsap.to('.box-2', {
        y: -120,
        ease: 'none',
        scrollTrigger: {
          trigger: '.box-2',
          containerAnimation: scrollTween,
          start: 'center 80%',
          end: 'center 20%',
          scrub: true,
          id: '2',
        },
      });

      //purple section
      ScrollTrigger.create({
        trigger: `.${cx('box-3')}`,
        containerAnimation: scrollTween,
        toggleClass: cx('active'),
        start: 'center 60%',
        id: '3',
      });

      // green section
      ScrollTrigger.create({
        trigger: `.${cx('green')}`,
        containerAnimation: scrollTween,
        start: 'center 65%',
        end: 'center 51%',
        onEnter: () => console.log('enter'),
        onLeave: () => console.log('leave'),
        onEnterBack: () => console.log('enterBack'),
        onLeaveBack: () => console.log('leaveBack'),
        onToggle: (self) => console.log('active', self.isActive),
        id: '4',
      });

      // only show the relevant section's markers at any given time
      gsap.set(
        document.querySelectorAll(
          '.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end',
        ),
        { autoAlpha: 0 },
      );

      ['red', 'gray', 'purple', 'green'].forEach((triggerClass, i) => {
        ScrollTrigger.create({
          trigger: `.${cx(triggerClass)}`,
          containerAnimation: scrollTween,
          start: 'left 30%',
          end: i === 3 ? 'right right' : 'right 30%',
          markers: false,

          onToggle: (self) => {
            gsap.to(document.querySelectorAll(`.marker-${i + 1}`), {
              duration: 0.25,
              autoAlpha: self.isActive ? 1 : 0,
            });
          },
        });
      });
    },
    { scope: animeRef },
  );

  return (
    <div className={cx('containContainer')}>
      <div className={cx('description', 'panel', 'hr-bottom')}>
        <h1>
          수평 "<code>컨테이너 애니메이션</code>"
        </h1>
        <p>
          이 페이지를 수직으로 스크롤하면 수평에서 스크롤 트리거를 활용, x축에서
          애니메이션이 진행되는 섹션을 가짜로 스크롤 하는 것을 볼 수 있습니다.
          <code>container animation</code>과 함께 특정 요소들이 뷰포트에
          수평적으로 들어올 때 애니메이션을 발생시킬 수 있습니다. 이건 약간
          ScrollTrigger 내부에 ScrollTrigger가 있는 것 같습니다.
        </p>
        <div className={cx('scroll-down')}>
          <div className={cx('arrow')}></div>
        </div>
      </div>

      <div className={cx('container')} ref={animeRef}>
        <div className={cx('panel', 'red')}>
          <h2>Scroll down to animate horizontally &gt;</h2>
        </div>

        <section className={cx('panel')}>
          <div>
            <pre className={cx('code-block')}>
              <code className={cx('language-js')}>
                {`gsap.to(".box-1", {
  y: -130,
  duration: 2,
  ease: "elastic",
  scrollTrigger: {
    trigger: ".box-1",
    containerAnimation: scrollTween,
    start: "left center",
    toggleActions: "play none none reset"
  }
});`}
              </code>
            </pre>
            <p>특정 스팟에서만 애니메이션을 발생시키기...</p>
          </div>
          <div className={cx('box-1', 'box', 'gradient-pink')}>box-1</div>
        </section>

        <section className={cx('panel', 'gray')}>
          <div>
            <pre className={cx('code-block')}>
              <code className={cx('language-js')}>{`gsap.to(".box-2", {
  y: -120,
  backgroundColor: "#1e90ff",
  ease: "none",
  scrollTrigger: {
    trigger: ".box-2",
    containerAnimation: scrollTween,
    start: "center 80%",
    end: "center 20%",
    scrub: true
  }
});`}</code>
            </pre>
            <p>
              ...또는 그것을 스크럽하여 되돌리기 &amp; 스크롤 바와 함께 진행하기
            </p>
          </div>
          <div className={cx('box-2', 'box')}>box-2</div>
        </section>
        <section className={cx('panel')}>
          <div>
            <pre className={cx('code-block')}>
              <code className={cx('language-js')}>{`ScrollTrigger.create({
  trigger: ".box-3",
  containerAnimation: scrollTween,
  toggleClass: "active",
  start: "center 60%"
});`}</code>
            </pre>
            <p>CSS 클래스 토글하기</p>
          </div>
          <div className={cx('box-3', 'box')}>box-3</div>
        </section>
        <section className={cx('panel', 'purple')}>
          <div>
            <pre className={cx('code-block')}>
              <code className={cx('language-js')}>
                {`ScrollTrigger.create({
  trigger: ".green",
  containerAnimation: scrollTween,
  start: "center 65%",
  end: "center 51%",
  onEnter: () => console.log("enter"),
  onLeave: () => console.log("leave"),
  onEnterBack: () => console.log("enterBack"),
  onLeaveBack: () => console.log("leaveBack"),
  onToggle: self => console.log("active", self.isActive)
});`}
              </code>
            </pre>
            <p>풍부한 콜백 시스템 활용하기</p>
          </div>
        </section>
      </div>

      <div className={cx('panel', 'final', 'green')}>
        <div style={{ color: 'white' }}>
          <h1>재밌지 않아요?</h1>
          <p>중요한 몇 가지 주의사항이 있습니다.</p>
          <ul>
            <li>
              그 가짜 스크롤 애니메이션 (just the part that's moving the
              container horizontally)은 ease가 없어야 합니다.(
              <code>ease: "none"</code>).
            </li>
            <li>
              Pinning and snapping won't work on ScrollTriggers with a{' '}
              <code>containerAnimation</code>.
            </li>
            <li>
              스크롤 위치에 따른 트리거 지점의 연결 설정은 컨테이너 내부 트리거
              요소에 가로방향 애니메이션이 적용되지 않는다는 것을 전제로 합니다.
              만약 당신이 트리거 요소 자체에 애니메이션을 적용해야 한다면,
              당신은 그것은 &lt;div&gt; 로 감싸고 그 &lt;div&gt;를 트리거로
              사용하거나, 트리거 요소의 이동거리를 end 위치 계산에 반영하면
              됩니다. 예를 들어, 트리거 요소를 왼쪽으로 100px 이동시키는 경우,
              <code>end</code> 위치도 왼쪽으로 더 이동시키면 됩니다.
            </li>
            <li>ScrollTrigger 3.8.0 버전이나 그 이후의 것을 필요로 함</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HorizontalContainer;
