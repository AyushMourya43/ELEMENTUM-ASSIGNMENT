import React, { useState } from 'react';
import useInView from '../hooks/useInView';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [ref, inView] = useInView();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section className={`newsletter ${inView ? 'in-view' : ''}`} ref={ref}>
      {/* Decorative purple blob */}
      <div className="newsletter__blob" />

      {/* Decorative wavy line */}
      <svg className="newsletter__wave" viewBox="0 0 300 60" fill="none">
        <path
          d="M0 30 Q75 5 150 30 Q225 55 300 30"
          stroke="#5a8a5a"
          strokeWidth="2"
          fill="none"
          strokeDasharray="700"
          strokeDashoffset={inView ? '0' : '700'}
          style={{ transition: 'stroke-dashoffset 2s ease 0.3s' }}
        />
      </svg>

      <div className="container newsletter__body">
        <h2 className="newsletter__title">
          Subscribe to<br />
          our newsletter
        </h2>
        <p className="newsletter__sub">To make your day special and even more memorable.</p>

        {submitted ? (
          <div className="newsletter__success">🎉 You're subscribed! Thank you.</div>
        ) : (
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <div className="newsletter__form-wrap">
              <input
                type="email"
                placeholder="Your email address"
                className="newsletter__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
              />
            </div>
            <button type="submit" className="newsletter__btn">Subscribe Now</button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Newsletter;
