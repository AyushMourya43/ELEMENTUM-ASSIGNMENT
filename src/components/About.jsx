import React from 'react';
import useInView from '../hooks/useInView';
import './About.css';

// If you later have local assets, update these paths to your own assets directory.

const About = () => {
  const [ref, inView] = useInView();

  return (
    <section
      className={`about ${inView ? 'in-view' : ''}`}
      ref={ref}
    >
      <div className="about__container">
        {/* Top row: text left, image right */}
        <div className="about__row about__row--top">
          <div className="about__text about__text--left">
            <h2 className="about__title">
              Tomorrow should
              <br />
              be better than <span className="about__highlight">today</span>
            </h2>
            <p className="about__body">
              We are a team of strategists, designers communicators, researchers.
              Together, we believe that progress only happens when you refuse to
              play things safe.
            </p>
            <a href="#" className="about__readmore">
              Read more <span className="about__dash" />
            </a>
          </div>

          <div className="about__visual about__visual--right">
            <div className="about__tri about__tri--top" />
            <div className="about__circle">
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&h=900&fit=crop"
                alt="Team collaborating at meeting"
              />
            </div>
          </div>
        </div>

        {/* Connecting curve */}
        <svg
          className="about__curve"
          viewBox="0 0 800 200"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M800 10 Q600 10 400 100 Q200 190 0 190"
            stroke="#E8574A"
            strokeWidth="2.5"
            fill="none"
            strokeDasharray="1200"
            strokeDashoffset={inView ? '0' : '1200'}
            style={{ transition: 'stroke-dashoffset 2s ease 0.4s' }}
          />
        </svg>

        {/* Bottom row: image left, text right */}
        <div className="about__row about__row--bottom">
          <div className="about__visual about__visual--left">
            <div className="about__circle">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=600&fit=crop"
                alt="Team working on laptop"
                loading="lazy"
              />
            </div>
            <div className="about__tri about__tri--bottom" />
          </div>

          <div className="about__text about__text--right">
            <h2 className="about__title">
              <span className="about__highlight about__highlight--blue">
                See how we can
                <br />
                help you progress
              </span>
            </h2>
            <p className="about__body">
              We add a layer of fearless insights and action that allows change
              makers to accelerate their progress in areas such as brand, design
              digital, comms and social research.
            </p>
            <a href="#" className="about__readmore">
              Read more <span className="about__dash" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
