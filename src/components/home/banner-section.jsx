"use client";

import { useEffect, useState } from "react";
import TestSlider from '@/components/home/test-slider'

export default function BannerSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const endDate = new Date("July 31, 2025 23:59:59").getTime();

    const countdownInterval = setInterval(() => {
      const now = new Date().getTime();
      const distance = endDate - now;

      if (distance < 0) {
        clearInterval(countdownInterval);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({
        days: formatTime(days),
        hours: formatTime(hours),
        minutes: formatTime(minutes),
        seconds: formatTime(seconds),
      });
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, []);

  const formatTime = (time) => (time < 10 ? "0" + time : time);

  return (
    <section className="banner">
      <div className="container">
        <div className="banner-wrapper">
          <div className="banner-left">
            <TestSlider/>
            {/* <h2>Discount on all Smart appliances up to 25%</h2>
            <p>Shop great deals on MacBook, iPad, iPhone and more.</p>
            <a href="#">Shop Now</a> */}
          </div>

          <div className="banner-right">
            <div className="offer-timer">
              <h3>Aurora Headset</h3>
              <div className="timer">
                <p className="days">
                  <span className="count">{timeLeft.days}</span> <br />
                  <span>Days</span>
                </p>
                <p className="hours">
                  <span className="count">{timeLeft.hours}</span> <br />
                  <span>Hr</span>
                </p>
                <p className="minutes">
                  <span className="count">{timeLeft.minutes}</span> <br />
                  <span>Min</span>
                </p>
                <p className="second">
                  <span className="count">{timeLeft.seconds}</span> <br />
                  <span>Sc</span>
                </p>
              </div>
              <a href="#">Buy Now</a>
            </div>

            <div className="arrival-offer">
              <div className="arrival-left">
                <h4>New Dual Sense</h4>
                <p>For Playstation 5g</p>
                <a href="#">View Details</a>
              </div>
              <div className="arrival-right">
                <h4>Instant Cameras</h4>
                <p>Get photo paper as gift</p>
                <a href="#">View Details</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
