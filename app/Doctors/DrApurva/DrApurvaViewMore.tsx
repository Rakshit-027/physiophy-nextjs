'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Award, BookOpen, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import '../DoctorProfile.css';

const DrApurvaViewMore = () => {
  const [isVisible, setIsVisible] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsVisible(true);
  }, []);

  const achievements = [
    { icon: <Award size={20} />, text: 'BPT | Physiotherapist' },
    { icon: <BookOpen size={20} />, text: 'Datta Meghe College of Physiotherapy, MUHS' },
    { icon: <Users size={20} />, text: 'Clinical & Home Physiotherapy' },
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
                src="https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-apurva-teltumbade.png"
                alt="Dr. Apurva Teltumbade"
                width={200}
                height={200}
                className="tanvi-profile-image"
              />
            </div>
          </div>

          <div className="tanvi-profile-intro">
            <h1 className="tanvi-profile-name">Dr. Apurva Teltumbade</h1>
            <p className="tanvi-profile-title">BPT | Physiotherapist</p>
          </div>
        </div>

        <div className="tanvi-profile-content">
          <div className="tanvi-bio-section">
            <p className="tanvi-profile-bio">
              Apurva Teltumbade, graduated from Datta Meghe College of Physiotherapy, MUHS, is an enthusiastic physiotherapist with 2 years of experience in the clinical field and nearly three years of experience as a home physiotherapist. She practices customized patient management, rehabilitation and mobility by means of efficient treatment.
            </p>
            <p className="tanvi-profile-bio">
              With an enthusiasm to help her patients get their mobility back, Apurva is always keen on knowing about the needs of every single patient and providing customized rehabilitation.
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

export default DrApurvaViewMore;
