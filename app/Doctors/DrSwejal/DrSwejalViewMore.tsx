'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Award, BookOpen, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import '../DoctorProfile.css';

const DrSwejalViewMore = () => {
  const [isVisible, setIsVisible] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsVisible(true);
  }, []);

  const achievements = [
    { icon: <Award size={20} />, text: 'BPT | Physiotherapist' },
    { icon: <BookOpen size={20} />, text: 'Rashtrasant Janardhan Swami College of Physiotherapy, MUHS' },
    { icon: <Users size={20} />, text: 'Certified in Kinesio Taping, Cupping & IASTM' },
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
                src="https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-swejal-wankhade.png"
                alt="Dr. Swejal Wankhade"
                width={200}
                height={200}
                className="tanvi-profile-image"
              />
            </div>
          </div>

          <div className="tanvi-profile-intro">
            <h1 className="tanvi-profile-name">Dr. Swejal Wankhade</h1>
            <p className="tanvi-profile-title">BPT | Physiotherapist</p>
          </div>
        </div>

        <div className="tanvi-profile-content">
          <div className="tanvi-bio-section">
            <p className="tanvi-profile-bio">
              Dr. Swejal Wankhade is a dedicated physiotherapist who graduated from Rashtrasant Janardhan Swami College of Physiotherapy, MUHS has clinical exposure in ICU, CCU, inpatient and outpatient rehabilitation, along with experience in home-based physiotherapy. Her clinical interests include musculoskeletal, neurological, paediatric, antenatal and postnatal rehabilitation.
            </p>
            <p className="tanvi-profile-bio">
              Dr. Swejal is a certified practitioner of Kinesio Taping, Cupping Therapy and Instrument-Assisted Soft Tissue Mobilization (IASTM). Her approach focuses on individualized, evidence-based care to restore movement, enhance functional abilities and improve overall quality of life.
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

export default DrSwejalViewMore;
