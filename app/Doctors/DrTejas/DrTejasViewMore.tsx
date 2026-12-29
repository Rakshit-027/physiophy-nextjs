'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Award, BookOpen, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import '../DoctorProfile.css';

const DrTejasViewMore = () => {
  const [isVisible, setIsVisible] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsVisible(true);
  }, []);

  const achievements = [
    { icon: <Award size={20} />, text: 'BPT | Physiotherapist' },
    { icon: <BookOpen size={20} />, text: 'Neuro & Stroke Rehab' },
    { icon: <Users size={20} />, text: 'Orthopaedic Rehabilitation' },
  ];

  return (
    <div className={`tanvi-profile-container ${isVisible ? 'fade-in' : ''}`} ref={profileRef}>
      <div className="tanvi-decorative-circle tanvi-circle-1"></div>
      <div className="tanvi-decorative-circle tanvi-circle-2"></div>
      <div className="tanvi-decorative-circle tanvi-circle-3"></div>

      <div className="tanvi-profile-card">
        <div className="tanvi-card-header">
          <div className="tanvi-profile-image-container">
            <div className="tanvi-profile-image-wrapper">
              <Image
                src="https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-tejas-rathod.png"
                alt="Dr. Tejas Rathod"
                width={200}
                height={200}
                className="tanvi-profile-image"
              />
            </div>
          </div>

          <div className="tanvi-profile-intro">
            <h1 className="tanvi-profile-name">Dr. Tejas Rathod</h1>
            <p className="tanvi-profile-title">BPT | Physiotherapist</p>
          </div>
        </div>

        <div className="tanvi-profile-content">
          <div className="tanvi-bio-section">
            <p className="tanvi-profile-bio">
              Dr Tejas Rathod is a dedicated physiotherapist specialising in Neuro Rehabilitation, stroke and orthopaedic rehabilitation.
            </p>
            <p className="tanvi-profile-bio">
              His focus is to improve patient mobility, strength, balance, co-ordination and enable them to gain independence within their function.
            </p>
          </div>

          <div className="tanvi-achievements-section">
            <div className="tanvi-achievements-list">
              {achievements.map((item, idx) => (
                <div key={idx} className="tanvi-achievement-item">
                  <div className="tanvi-achievement-icon">{item.icon}</div>
                  <span className="tanvi-achievement-text">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="tanvi-action-section">
            <Link
              href="/#bookappoitment"
              className="tanvi-cta-button"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrTejasViewMore;
