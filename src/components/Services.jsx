import React, { useState } from 'react';
import useInView from '../hooks/useInView';
import './Services.css';

const services = [
  {
    id: 1,
    category: 'Office of multiple shared content',
    title: 'Collaborative & partnership',
  },
  {
    id: 2,
    category: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    id: 3,
    category: 'Delta faucet content, social, digital',
    title: 'Piloting digital con',
    titleSuffix: 'dence',
    emoji: '🤩',
  },
];

const Services = () => {
  const [hovered, setHovered] = useState(null);
  const [ref, inView] = useInView();

  return (
    <section className={`services ${inView ? 'in-view' : ''}`} ref={ref}>
      <div className="services__inner">
        <div className="services__header">
          <svg
            className="services__curve"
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
              strokeDashoffset={inView ? "0" : "1200"}
              style={{ transition: "stroke-dashoffset 2s ease 0.4s" }}
            />
          </svg>
          <h2 className="services__title">
            What we <span className="services__can">can</span><br />
            <span className="services__offer">offer</span> you!
          </h2>
        </div>

        <div className="services__list">
          {services.map((s, i) => (
            <div
              key={s.id}
              className={`services__row ${hovered === s.id ? 'is-hovered' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
              onMouseEnter={() => setHovered(s.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <p className="services__category">{s.category}</p>
              <h3 className="services__row-title">
                {s.emoji
                  ? <>{s.title}<span className="services__emoji">{s.emoji}</span>{s.titleSuffix}</>
                  : s.title
                }
              </h3>
              <span className="services__arrow">&#x2192;</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;