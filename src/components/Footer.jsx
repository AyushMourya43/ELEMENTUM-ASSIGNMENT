import React from 'react';
import './Footer.css';

const cols = [
  {
    heading: 'Company',
    links: ['Home', 'Suite', 'Teams', 'Blog'],
  },
  {
    heading: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'Equities', 'Accessiblity'],
  },
  {
    heading: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'],
  },
  {
    heading: 'Terms & Policies',
    isContact: true,
    items: [
      '2446 Governors S/7,',
      'ECHO4J2 6INC',
      '123-456-789-0',
      'hello@elementum.com',
    ],
  },
];

const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <div className="footer__grid">
        {cols.map((col, i) => (
          <div key={i} className="footer__col">
            <h4 className="footer__heading">{col.heading}</h4>
            {col.isContact ? (
              <ul className="footer__contact">
                {col.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <ul className="footer__links">
                {col.links.map((l) => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <div className="footer__bottom">
        <p>©2023 Elementum. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
