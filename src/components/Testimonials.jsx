import React from 'react';
import useInView from '../hooks/useInView';
import './Testimonials.css';

const floatingAvatars = [
  { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face', size: 'sm', top: '8%', left: '15%', delay: '0s' },
  { src: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=100&h=100&fit=crop&crop=face', size: 'md', top: '25%', left: '5%', delay: '0.2s' },
  { src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=160&h=160&fit=crop&crop=face', size: 'xl', top: '42%', left: '10%', delay: '0.35s' },
  { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face', size: 'lg', top: '68%', left: '3%', delay: '0.4s' },
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face', size: 'sm', top: '12%', right: '10%', delay: '0.1s' },
  { src: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&h=120&fit=crop&crop=face', size: 'lg', top: '38%', right: '6%', delay: '0.3s' },
  { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&h=100&fit=crop&crop=face', size: 'md', top: '70%', right: '8%', delay: '0.5s' },
];

const Testimonials = () => {
  const [ref, inView] = useInView();

  return (
    <section className={`testimonials ${inView ? 'in-view' : ''}`} ref={ref}>
      <div className="container testimonials__stage">
        {/* Floating avatars */}
        {floatingAvatars.map((a, i) => (
          <div
            key={i}
            className={`testimonials__avatar testimonials__avatar--${a.size}`}
            style={{
              top: a.top,
              left: a.left || 'auto',
              right: a.right || 'auto',
              animationDelay: a.delay,
              zIndex: 900 + i,
            }}
          >
            <img src={a.src} alt="Customer" />
          </div>
        ))}

        {/* Central content */}
        <div className="testimonials__center">
          <h2 className="testimonials__heading">
            What our customer says <span className="testimonials__hl">About Us</span>
          </h2>

          <div className="testimonials__card">
            <span className="testimonials__qmark testimonials__qmark--open">"</span>
            <p className="testimonials__quote">
              Elementum delivered the site with in the timeline as they requested. In the end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.
            </p>
            <span className="testimonials__qmark testimonials__qmark--close">"</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;