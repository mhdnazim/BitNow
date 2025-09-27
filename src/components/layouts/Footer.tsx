import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaGlobe } from 'react-icons/fa';
import styles from '../Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <div className={styles.container}>
          {/* Column 1: Brand Info */}
          <div className={styles.footerColumn}>
            <h3 className={styles.logo}>Ⓑ BitNow</h3>
            <p>Lorem ipsum, jdjdnfnj Hhshsjsjsnsv</p>
            <div className={styles.socialIcons}>
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
            </div>
          </div>

          {/* Column 2: Other Pages */}
          <div className={styles.footerColumn}>
            <h4>Other Pages</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Token Sale</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className={styles.footerColumn}>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Term Of Service</a></li>
              <li><a href="#">Disclaimer</a></li>
              <li><a href="#">Credits</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className={styles.footerColumn}>
            <h4>Newsletter</h4>
            <p>At habitant maecenas lacus adipiscing non. Accumsan etiam non praesent.</p>
            <form className={styles.newsletterForm}>
              <input type="email" placeholder="Your email address" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={styles.container}>
          <div className={styles.languageSelector}>
            <FaGlobe />
            <span>Cestina</span>
            <span className={styles.arrow}>▼</span>
          </div>
          <div className={styles.legalLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Notice at Collection</a>
            <a href="#">Terms</a>
          </div>
          <div className={styles.copyright}>
            Copyright © {new Date().getFullYear()} Atlassian
          </div>
        </div>
      </div>
    </footer>
  );
}