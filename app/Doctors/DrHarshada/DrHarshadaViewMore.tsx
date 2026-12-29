'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Award, BookOpen, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import '../DoctorProfile.css';

const DrHarshadaViewMore = () => {
  const [isVisible, setIsVisible] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsVisible(true);
  }, []);

  const achievements = [
    { icon: <Award size={20} />, text: 'BPT | Physiotherapist' },
    { icon: <BookOpen size={20} />, text: 'Shri K. R. Pandav College of Physiotherapy (MUHS)' },
    { icon: <Users size={20} />, text: 'Certified in Dry Needling, NDT/Bobath, Cupping & IASTM' },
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
                src="https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-harshada-bawanthade.png"
                alt="Dr. Harshada Bawanthade"
                width={200}
                height={200}
                className="tanvi-profile-image"
              />
            </div>
          </div>

          <div className="tanvi-profile-intro">
            <h1 className="tanvi-profile-name">Dr. Harshada Bawanthade</h1>
            <p className="tanvi-profile-title">BPT | Physiotherapist</p>
          </div>
        </div>

        <div className="tanvi-profile-content">
          <div className="tanvi-bio-section">
            <p className="tanvi-profile-bio">
              Dr. Harshada Bawanthade is a dedicated physiotherapist who graduated from Shri K. R. Pandav College of Physiotherapy, affiliated with Maharashtra University of Health Sciences (MUHS). She has experience in clinical and home-based physiotherapy, with exposure to ICU, IPD, and OPD patient care.
            </p>
            <p className="tanvi-profile-bio">
              Her clinical interests include musculoskeletal and neurological rehabilitation, post-operative rehabilitation, and critical care physiotherapy. She focuses on individualized, evidence-based treatment to improve patients&apos; mobility, strength, balance, functional independence, and overall quality of life. She is certified in Dry Needling, NDT/Bobath, Cupping Therapy, and Instrument-Assisted Soft Tissue Mobilization (IASTM).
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

export default DrHarshadaViewMore;
