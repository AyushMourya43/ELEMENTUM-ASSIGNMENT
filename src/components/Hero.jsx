import React from 'react';
import useInView from '../hooks/useInView';
import './Hero.css';

const teamPhotos = [
  { id: 1, src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=160&h=160&fit=crop&crop=face', alt: 'Team member', size: 'lg' },
  { id: 2, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop&crop=face', alt: 'Team member', size: 'md' },
  { id: 3, src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&h=160&fit=crop&crop=face', alt: 'Team member', size: 'sm' },
  { id: 4, src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop&crop=face', alt: 'Team member', size: 'md' },
  { id: 5, src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&h=160&fit=crop&crop=face', alt: 'Team member', size: 'lg' },
  { id: 6, src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=160&h=160&fit=crop&crop=face', alt: 'Team member', size: 'lg' },
  { id: 7, src: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=160&h=160&fit=crop&crop=face', alt: 'Team member', size: 'md' },
  { id: 8, src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&h=160&fit=crop&crop=face', alt: 'Team member', size: 'sm' },
];

const Hero = () => {
  const [ref, inView] = useInView();

  return (
    <section className="hero" ref={ref}>
      <div className={`hero__border-box ${inView ? 'in-view' : ''}`}>

        {/* Purple half-circle decoration */}
        <div className="hero__half-circle" />

        <div className="container hero__content">
          <h1 className="hero__title">
            {/* Line 1: The thinkers and */}
            <span className="hero__line">
              The <span className="hero__thinkers">
                thinkers
                {/* Hand-drawn yellow underline SVG */}
                <svg className="hero__squiggle" viewBox="0 0 200 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M2 10 Q50 3 100 10 Q150 17 198 8"
                    stroke="#F5C842"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="300"
                    strokeDashoffset={inView ? '0' : '300'}
                    style={{ transition: 'stroke-dashoffset 1s ease 0.5s' }}
                  />
                  <path
                    d="M2 14 Q50 8 100 14 Q150 20 198 12"
                    stroke="#F5C842"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="300"
                    strokeDashoffset={inView ? '0' : '300'}
                    style={{ transition: 'stroke-dashoffset 1s ease 0.7s' }}
                  />
                </svg>
              </span> and
            </span>

            {/* Line 2: doers were changing */}
            <span className="hero__line">
              doers were <span className="hero__pill hero__pill--pink">changing</span>
            </span>

            {/* Line 3: the status Quo with */}
            <span className="hero__line">
              the <span className="hero__pill hero__pill--green">status</span> Quo with
            </span>
          </h1>

          <p className="hero__subtitle">
            We are a team of strategists, designers communicators, researchers. Together,
            we believe that progress only happens when you refuse to play thing safe.
          </p>

          {/* Team Photos Row */}
          <div className="hero__photos">
            {teamPhotos.map((p, i) => (
              <div
                key={p.id}
                className={`hero__photo hero__photo--${p.size}`}
                style={{ transitionDelay: `${0.5 + i * 0.1}s` }}
              >
                <img src={p.src} alt={p.alt} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
