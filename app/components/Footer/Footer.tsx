'use client';

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import "./Footer.css";
import insta from "../../assets/My_Instagram_QR_Code.svg";

// Primary quick links in the main navigation grid
const linkGroups = {
  Company: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/pages/About" },
    { label: "Services", href: "/pages/Services" },
    { label: "Book Appointment", href: "/pages/Bookappoitment" },
    { label: "Contact Us", href: "/pages/Contact" },
    { label: "Patient Care Guide", href: "/pages/FAQ" },
  ],
  Specialities: [
    { label: "Neurological Rehab in Nagpur", href: "/specialities/neuro-rehab" },
    { label: "Orthopaedic Physiotherapy in Nagpur", href: "/specialities/ortho-rehab" },
    { label: "Pediatric Rehabilitation in Nagpur", href: "/specialities/pediatric-rehab" },
    { label: "Spine & Back Care in Nagpur", href: "/specialities/spine-rehab" },
    { label: "Women's Health in Nagpur", href: "/specialities/womens-health-care" },
    { label: "Geriatric Rehab in Nagpur", href: "/specialities/geriatric-rehab" },
  ],
  Treatments: [
    { label: "Robotic Therapy in Nagpur", href: "/#robotic-physiotherapy" },
    { label: "VR Therapy in Nagpur", href: "/#robotic-physiotherapy" },
    { label: "Back & Neck Pain in Nagpur", href: "/services/back-neck-pain-physiotherapy-nagpur" },
    { label: "Sports Physiotherapy in Nagpur", href: "/sports-physiotherapy-nagpur" },
    { label: "Home Visit Physio in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Dry Needling in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Cupping Therapy in Nagpur", href: "/#specialized-advanced-therapies" },
  ],
  Locations: [
    { label: "Dhantoli Clinic in Nagpur", href: "/best-physiotherapy-clinic-nagpur" },
    { label: "Kharbi Center in Nagpur", href: "/best-physiotherapy-center-nagpur" },
    { label: "Dharampeth Home Care in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Civil Lines Home Care in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Manish Nagar Home Care in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Besa & Pipla Home Care in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
  ],
  "Advanced Therapies": [
    { label: "Robotic Therapy in Nagpur", href: "/#robotic-physiotherapy" },
    { label: "VR Therapy in Nagpur", href: "/#robotic-physiotherapy" },
    { label: "Electrotherapy in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Hydrotherapy in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Kinesio Taping in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Myofascial Release in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Joint Mobilization in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "10 Signs You Need Physio in Nagpur", href: "/blog/10-signs-you-need-physiotherapy-nagpur" },
  ],
};

// 120+ Extended SEO Quick Links organized by medical specialty, conditions, therapies & Nagpur localities
const seoDirectoryGroups = {
  "Spine, Back & Neck Care": [
    { label: "Back & Neck Pain Physiotherapy in Nagpur", href: "/services/back-neck-pain-physiotherapy-nagpur" },
    { label: "Severe Back Pain Treatment in Nagpur", href: "/back-pain-physiotherapy-nagpur" },
    { label: "Slipped Disc & Herniation Care in Nagpur", href: "/specialities/spine-rehab/slipped-disc-herniation" },
    { label: "Sciatica & Nerve Pain Relief in Nagpur", href: "/specialities/spine-rehab/sciatica-radiculopathy" },
    { label: "Chronic Neck & Cervical Pain in Nagpur", href: "/specialities/spine-rehab/chronic-neck-pain" },
    { label: "Posture Correction & Ergonomics in Nagpur", href: "/services/back-neck-pain-physiotherapy-nagpur" },
    { label: "Upper Back Muscle Spasm Care in Nagpur", href: "/services/back-neck-pain-physiotherapy-nagpur" },
    { label: "Sciatica & Slip Disc Specialist in Nagpur", href: "/specialities/spine-rehab/slipped-disc-herniation" },
    { label: "Spine Rehabilitation Overview in Nagpur", href: "/specialities/spine-rehab" },
  ],
  "Joint & Orthopaedic Care": [
    { label: "Knee Osteoarthritis Physio in Nagpur", href: "/specialities/ortho-rehab/osteoarthritis" },
    { label: "Frozen Shoulder Treatment in Nagpur", href: "/specialities/ortho-rehab/frozen-shoulder" },
    { label: "Cervical & Lumbar Spondylosis in Nagpur", href: "/specialities/ortho-rehab/spondylosis-cervical-lumbar" },
    { label: "Post-Joint Replacement Rehab in Nagpur", href: "/specialities/ortho-rehab/post-joint-replacement-rehab" },
    { label: "Plantar Fasciitis Heel Pain in Nagpur", href: "/specialities/ortho-rehab/plantar-fasciitis" },
    { label: "Sports Injury Rehabilitation in Nagpur", href: "/sports-physiotherapy-nagpur" },
    { label: "Post-Fracture Mobility Care in Nagpur", href: "/specialities/ortho-rehab" },
    { label: "Orthopaedic Care Overview in Nagpur", href: "/specialities/ortho-rehab" },
  ],
  "Neuro & Paralysis Care": [
    { label: "Stroke & Hemiplegia Rehab in Nagpur", href: "/specialities/neuro-rehab/stroke-hemiplegia" },
    { label: "Bell's Palsy Facial Therapy in Nagpur", href: "/specialities/neuro-rehab/bells-palsy" },
    { label: "Parkinson's Disease Management in Nagpur", href: "/specialities/neuro-rehab/parkinsons-disease" },
    { label: "Spinal Cord Injury Recovery in Nagpur", href: "/specialities/neuro-rehab/spinal-cord-injuries" },
    { label: "Multiple Sclerosis (MS) Care in Nagpur", href: "/specialities/neuro-rehab/multiple-sclerosis" },
    { label: "Diabetic Neuropathy Therapy in Nagpur", href: "/specialities/neuro-rehab/diabetic-neuropathy" },
    { label: "Neuro Gait & Balance Training in Nagpur", href: "/specialities/neuro-rehab" },
    { label: "Paralysis Recovery Physiotherapy in Nagpur", href: "/specialities/neuro-rehab/stroke-hemiplegia" },
    { label: "Vestibular & Vertigo Rehabilitation in Nagpur", href: "/specialities/neuro-rehab" },
    { label: "Neuro Rehabilitation Overview in Nagpur", href: "/specialities/neuro-rehab" },
  ],
  "Pediatric Physiotherapy": [
    { label: "Child Developmental Delay in Nagpur", href: "/specialities/pediatric-rehab/developmental-delay" },
    { label: "Cerebral Palsy Therapy in Nagpur", href: "/specialities/pediatric-rehab/cerebral-palsy" },
    { label: "Autism Spectrum Disorder (ASD) in Nagpur", href: "/specialities/pediatric-rehab/autism-spectrum-disorder" },
    { label: "Down Syndrome Motor Therapy in Nagpur", href: "/specialities/pediatric-rehab/down-syndrome" },
    { label: "Muscular Dystrophy Support in Nagpur", href: "/specialities/pediatric-rehab/muscular-dystrophy" },
    { label: "Spina Bifida Rehabilitation in Nagpur", href: "/specialities/pediatric-rehab/spina-bifida" },
    { label: "Pediatric Brain Injury Care in Nagpur", href: "/specialities/pediatric-rehab/traumatic-brain-injury-pediatric" },
    { label: "Pediatric Rehabilitation Overview in Nagpur", href: "/specialities/pediatric-rehab" },
  ],
  "Specialized Pediatric Conditions": [
    { label: "Juvenile Arthritis Therapy in Nagpur", href: "/specialities/pediatric-rehab/juvenile-arthritis" },
    { label: "Clubfoot Correction Therapy in Nagpur", href: "/specialities/pediatric-rehab/clubfoot-post-surgical-pediatric" },
    { label: "Brachial Plexus Injury Care in Nagpur", href: "/specialities/pediatric-rehab/brachial-plexus-injury" },
    { label: "Pediatric Toe Walking Therapy in Nagpur", href: "/specialities/pediatric-rehab/autism-spectrum-disorder" },
    { label: "Hypotonia & Low Muscle Tone in Nagpur", href: "/specialities/pediatric-rehab/down-syndrome" },
    { label: "Pediatric Balance & Gait Care in Nagpur", href: "/specialities/pediatric-rehab" },
    { label: "Early Child Milestone Support in Nagpur", href: "/specialities/pediatric-rehab/developmental-delay" },
    { label: "Pediatric Sensory Integration in Nagpur", href: "/specialities/pediatric-rehab/autism-spectrum-disorder" },
  ],
  "Women's Health & Geriatric": [
    { label: "Antenatal & Postnatal Care (ANC/PNC) in Nagpur", href: "/specialities/womens-health-care/anc-pnc-rehabilitation" },
    { label: "Diastasis Recti Correction in Nagpur", href: "/specialities/womens-health-care/diastasis-recti-correction" },
    { label: "Pelvic Floor Strengthening in Nagpur", href: "/specialities/womens-health-care/pelvic-floor-strengthening" },
    { label: "Pregnancy Pelvic & Back Relief in Nagpur", href: "/specialities/womens-health-care" },
    { label: "Elderly Fall Prevention & Balance in Nagpur", href: "/specialities/geriatric-rehab/geriatric-fall-prevention" },
    { label: "Osteoporosis & Bone Health in Nagpur", href: "/specialities/geriatric-rehab/osteoporosis-bone-health" },
    { label: "Senior Mobility & Joint Care in Nagpur", href: "/specialities/geriatric-rehab" },
    { label: "Senior Mobility Program (AGEWELL 50+) in Nagpur", href: "/specialities/geriatric-rehab" },
    { label: "Post-Pregnancy Pelvic Care (HERR HEALTH) in Nagpur", href: "/specialities/womens-health-care" },
    { label: "Women's Health Physiotherapy in Nagpur", href: "/specialities/womens-health-care" },
  ],
  "Post-Surgical & Joint Rehab": [
    { label: "Total Knee Replacement Rehab in Nagpur", href: "/specialities/ortho-rehab/post-joint-replacement-rehab" },
    { label: "Hip Replacement Physiotherapy in Nagpur", href: "/specialities/ortho-rehab/post-joint-replacement-rehab" },
    { label: "ACL & Ligament Surgery Rehab in Nagpur", href: "/sports-physiotherapy-nagpur" },
    { label: "Post-Spine Surgery Rehabilitation in Nagpur", href: "/specialities/spine-rehab" },
    { label: "Rotator Cuff Repair Physio in Nagpur", href: "/specialities/ortho-rehab/frozen-shoulder" },
    { label: "Clubfoot Post-Surgical Rehab in Nagpur", href: "/specialities/pediatric-rehab/clubfoot-post-surgical-pediatric" },
    { label: "Post-Fracture Mobility Care in Nagpur", href: "/specialities/ortho-rehab" },
    { label: "Post-Operative Pain Management in Nagpur", href: "/services/back-neck-pain-physiotherapy-nagpur" },
  ],
  "Sports Injury & Performance": [
    { label: "Running & Shin Splints Rehab in Nagpur", href: "/sports-physiotherapy-nagpur" },
    { label: "Tennis & Golfer's Elbow Relief in Nagpur", href: "/sports-physiotherapy-nagpur" },
    { label: "Ankle Sprain & Ligament Tear in Nagpur", href: "/sports-physiotherapy-nagpur" },
    { label: "Hamstring & Quadriceps Strain in Nagpur", href: "/sports-physiotherapy-nagpur" },
    { label: "Shoulder Impingement Therapy in Nagpur", href: "/sports-physiotherapy-nagpur" },
    { label: "Sports Kinesiology Taping in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Sports Biomechanical Analysis in Nagpur", href: "/sports-physiotherapy-nagpur" },
    { label: "Athlete Strength & Agility Rehab in Nagpur", href: "/sports-physiotherapy-nagpur" },
  ],
  "Advanced Clinical Modalities": [
    { label: "Robotic Therapy in Nagpur", href: "/#robotic-physiotherapy" },
    { label: "VR Therapy in Nagpur", href: "/#robotic-physiotherapy" },
    { label: "Robotic Physiotherapy in Nagpur", href: "/#robotic-physiotherapy" },
    { label: "AI Motion Tracking Physiotherapy in Nagpur", href: "/#robotic-physiotherapy" },
    { label: "Virtual Reality Stroke Rehab in Nagpur", href: "/#robotic-physiotherapy" },
    { label: "Dry Needling Therapy in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Cupping Therapy & Decompression in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Kinesio Sports Taping in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Electrotherapy & IFT Modalities in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Hydrotherapy & Aquatic Care in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Manual Joint Mobilization in Nagpur", href: "/#specialized-advanced-therapies" },
    { label: "Myofascial Trigger Release in Nagpur", href: "/#specialized-advanced-therapies" },
  ],
  "Nagpur Central & South Areas": [
    { label: "Physiotherapy in Dhantoli, Nagpur", href: "/best-physiotherapy-clinic-nagpur" },
    { label: "Physiotherapy in Kharbi, Nagpur", href: "/best-physiotherapy-center-nagpur" },
    { label: "Home Physio Dharampeth in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Civil Lines in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Ramdaspeth in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Manish Nagar in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Besa & Pipla in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Wardha Road in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Ajni & Chhatrapati Square in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio MIHAN & Jamtha in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
  ],
  "Nagpur East Localities": [
    { label: "Home Physio Nandanvan in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Mahal & Gandhibagh in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Hudkeshwar & Dighori in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Ayodhya Nagar in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Reshim Bagh in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Manewada in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Sakkardara in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Umred Road in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
  ],
  "Nagpur West & South Areas": [
    { label: "Home Physio Trimurti Nagar in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Pratap Nagar in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Laxmi Nagar in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Bajaj Nagar in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Shankar Nagar in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Narendra Nagar in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Somalwada in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Hingna Road in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Hingna & Wanadongri in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
  ],
  "Nagpur North Localities": [
    { label: "Home Physio Sadar Bazar in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Byramji Town in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Jaripatka in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Kadbi Chowk in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Sitabuldi in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Chaoni in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Katol Road in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Koradi Road in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Kamptee Road in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Seminary Hills in Nagpur", href: "/home-visit-physiotherapy-nagpur" },
  ],
  "Specialist Doctor Directory": [
    { label: "Dr. Tanvi Katariya (Founder & Senior Neuro PT)", href: "/Doctors/DrTanvi" },
    { label: "Dr. Urvashi Gahukar (Consultant PT)", href: "/Doctors/DrUrvashi" },
    { label: "Dr. Ankit Telang (Consultant PT)", href: "/Doctors/DrAnkit" },
    { label: "Dr. Harshada Bawanthade (Consultant PT)", href: "/Doctors/DrHarshada" },
    { label: "Dr. Apurva Teltumbade (Consultant PT)", href: "/Doctors/DrApurva" },
    { label: "Dr. Tejas Rathod (Consultant PT)", href: "/Doctors/DrTejas" },
    { label: "Dr. Swejal Wankhade (Consultant PT)", href: "/Doctors/DrSwejal" },
  ],
  "Popular SEO Searches & Links": [
    { label: "1st Robotic Physiotherapy Clinic in Central India", href: "/#robotic-physiotherapy" },
    { label: "Online Physiotherapy Consultation in India", href: "/physiophy-app" },
    { label: "Best Telerehabilitation in India", href: "/physiophy-app" },
    { label: "Best Robotic Physiotherapy in Nagpur", href: "/#robotic-physiotherapy" },
    { label: "Best Physiotherapy Clinic in Nagpur", href: "/best-physiotherapy-clinic-nagpur" },
    { label: "Best Physiotherapy Center in Nagpur", href: "/best-physiotherapy-center-nagpur" },
    { label: "Top Physiotherapists in Nagpur", href: "/top-physiotherapist-nagpur" },
    { label: "Physiotherapy Clinic Near Me in Nagpur", href: "/physiotherapy-clinic-near-me" },
    { label: "Dr. Tanvi Shah (Best Physio) in Nagpur", href: "/tanvi-shah-best-physiotherapist-nagpur" },
    { label: "Consultant Physiotherapy Team in Nagpur", href: "/Doctors/DrTanvi" },
    { label: "10 Signs You Need Physiotherapy in Nagpur", href: "/blog/10-signs-you-need-physiotherapy-nagpur" },
    { label: "PhysioPhy Mobile Health App in Nagpur", href: "/physiophy-app" },
  ],
};

const Footer = () => {
  const [showAllLinks, setShowAllLinks] = useState(false);
  const [showSeoDirectory, setShowSeoDirectory] = useState(false);

  const groupEntries = Object.entries(linkGroups);
  const visibleGroups = showAllLinks ? groupEntries : groupEntries.slice(0, 2);

  return (
    <footer className="physio-footer" role="contentinfo" aria-label="PhysioPhy Footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-section brand">
          <Link href="/" className="footer-logo">
            Physio<span>Phy</span>
          </Link>
          <p className="footer-text">
            Expert physiotherapy care with a personalized approach — helping you
            move better, feel stronger, and live pain-free. Trusted across Nagpur
            for clinical excellence and compassionate rehabilitation.
          </p>
        </div>

        {/* Quick links (categorized) */}
        <div className="footer-section">
          <h3 className="footer-title">Quick Links</h3>
          <div className="quick-links-groups">
            {visibleGroups.map(([group, links]) => (
              <div className="link-group" key={group}>
                <h4>{group}</h4>
                <ul>
                  {links.map((link, i) => (
                    <li key={i}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {groupEntries.length > 2 && (
            <button
              className="see-all-btn"
              onClick={() => setShowAllLinks(!showAllLinks)}
              aria-expanded={showAllLinks}
            >
              {showAllLinks ? "Show less" : `See all ${groupEntries.length} categories`}
            </button>
          )}
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3 className="footer-title">Contact</h3>
          <ul className="footer-contact">
            <li>
              <span className="icon-wrap"><MapPin size={16} /></span>
              <span>Ground Floor, Hyatt Medicare, Dhantoli, Nagpur – 440012</span>
            </li>
            <li>
              <span className="icon-wrap"><MapPin size={16} /></span>
              <span>Pl 83, Shrikrishna Nagar, Kharbi, Nagpur – 440024</span>
            </li>
            <li>
              <span className="icon-wrap"><Phone size={16} /></span>
              <span>
                <a href="tel:+919970127614">+91 99701 27614</a><br />
                <a href="tel:+917020427614">+91 70204 27614</a>
              </span>
            </li>
            <li>
              <span className="icon-wrap"><Mail size={16} /></span>
              <a href="mailto:contact@physiophy.com">contact@physiophy.com</a>
            </li>
          </ul>
        </div>

        {/* Follow / QR */}
        <div className="footer-section">
          <h3 className="footer-title">Scan & Follow</h3>
          <div className="follow-block">
            <div className="flex flex-wrap items-start gap-4">
              <div className="qr-code">
                <Image
                  src={insta}
                  alt="Instagram QR Code"
                  width={110}
                  height={110}
                />
                <span>Scan to follow on Instagram</span>
              </div>
              <a
                href="https://play.google.com/store/apps/details?id=com.physiophy"
                target="_blank"
                rel="noopener noreferrer"
                className="qr-code"
              >
                <Image
                  src="/physiophy-app-qr.png"
                  alt="Download PhysioPhy App QR Code"
                  width={110}
                  height={110}
                  className="invert mix-blend-screen"
                />
                <span>Scan to Download App</span>
              </a>
            </div>
            <div className="social-links">
              <a href="https://www.facebook.com/PhysioPhyPhysiotherapyCentre/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://www.youtube.com/@PhysioPhy" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Youtube size={18} />
              </a>
              <a href="https://www.instagram.com/physio.phy/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://www.linkedin.com/in/physio-phy/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          SEO Quick Links Directory (120+ Links)
          ==================================================================== */}
      <div className="footer-seo-section">
        <div className="seo-section-header">
          <button
            className="seo-toggle-btn"
            onClick={() => setShowSeoDirectory(!showSeoDirectory)}
            aria-expanded={showSeoDirectory}
            aria-controls="seo-directory-grid"
          >
            <span>{showSeoDirectory ? "Hide Quick Links" : "Show Quick Links"}</span>
            {showSeoDirectory ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        <div
          id="seo-directory-grid"
          className={`seo-grid ${showSeoDirectory ? "is-open" : "is-collapsed"}`}
        >
          {Object.entries(seoDirectoryGroups).map(([category, links]) => (
            <div className="seo-group" key={category}>
              <h4 className="seo-group-title">{category}</h4>
              <ul className="seo-link-list">
                {links.map((link, idx) => (
                  <li key={idx}>
                    <Link href={link.href} className="seo-quick-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© {new Date().getFullYear()} PhysioPhy. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link href="/cancellation-refund">Cancellation & Refund</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-conditions">Terms & Conditions</Link>
            <Link href="/shipping-policy">Shipping Policy</Link>
            <Link href="/account-deletion">Account Data Deletion</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
