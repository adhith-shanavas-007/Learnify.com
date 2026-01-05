import React, { useRef } from 'react';
import "./Testimonials.css";
import next_icon from "../../assets/next-icon.png";
import back_icon from "../../assets/back-icon.png";
import user_1 from "../../assets/user-1.png";
import user_2 from "../../assets/user-2.png";
import user_3 from "../../assets/user-3.png";
import user_4 from "../../assets/user-4.png";

const Testimonials = () => {
  const slider = useRef();
  const tx = useRef(0); // keeps track of slider position between renders

  const slideForward = () => {
    if (tx.current > -50) {
      tx.current -= 25;
    }
    slider.current.style.transform = `translateX(${tx.current}%)`;
  };

  const slideBackward = () => {
    if (tx.current < 0) {
      tx.current += 25;
    }
    slider.current.style.transform = `translateX(${tx.current}%)`;
  };

  return (
    <div className="testimonials">
      <img src={next_icon} alt="Next" className="next-btn" onClick={slideForward} />
      <img src={back_icon} alt="Back" className="back-btn" onClick={slideBackward} />
      
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="User 1" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Learnify, USA</span>
                </div>
              </div>
              <p>
               Pursuing my degree at Learnify was a great decision—its supportive community and top-notch facilities exceeded my expectations. The focus on academic excellence made my learning experience truly rewarding.
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="User 2" />
                <div>
                  <h3>Sarah Lee</h3>
                  <span>Learnify, Canada</span>
                </div>
              </div>
              <p>
               Learnify helped me grow both academically and personally.
                Professors here genuinely care about your progress.
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="User 3" />
                <div>
                  <h3>Michael Chen</h3>
                  <span>Learnify, UK</span>
                </div>
              </div>
              <p>
                The diversity and inclusivity at Learnify create an environment
                where everyone feels valued and inspired to succeed.
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="User 4" />
                <div>
                  <h3>Priya Sharma</h3>
                  <span>Learnify, India</span>
                </div>
              </div>
              <p>
                My journey at Learnify transformed me into a confident
                professional. The hands-on learning made all the difference.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
