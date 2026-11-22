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
    { label: "Neurological Rehab", href: "/specialities/neuro-rehab" },
    { label: "Orthopaedic Physiotherapy", href: "/specialities/ortho-rehab" },
    { label: "Pediatric Rehabilitation", href: "/specialities/pediatric-rehab" },
    { label: "Spine & Back Care", href: "/specialities/spine-rehab" },
    { label: "Women's Health", href: "/specialities/womens-health-care" },
    { label: "Geriatric Rehab", href: "/specialities/geriatric-rehab" },
  ],
  Treatments: [
    { label: "Back & Neck Pain", href: "/services/back-neck-pain-physiotherapy-nagpur" },
    { label: "Sports Physiotherapy", href: "/sports-physiotherapy-nagpur" },
    { label: "Home Visit Physio", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Robotic Physiotherapy", href: "/#robotic-physiotherapy" },
    { label: "Dry Needling", href: "/#specialized-advanced-therapies" },
    { label: "Cupping Therapy", href: "/#specialized-advanced-therapies" },
  ],
  Locations: [
    { label: "Dhantoli Clinic", href: "/best-physiotherapy-clinic-nagpur" },
    { label: "Kharbi Center", href: "/best-physiotherapy-center-nagpur" },
    { label: "Dharampeth Home Care", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Civil Lines Home Care", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Manish Nagar Home Care", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Besa & Pipla Home Care", href: "/home-visit-physiotherapy-nagpur" },
  ],
  "Advanced Therapies": [
    { label: "Electrotherapy", href: "/#specialized-advanced-therapies" },
    { label: "Hydrotherapy", href: "/#specialized-advanced-therapies" },
    { label: "Kinesio Taping", href: "/#specialized-advanced-therapies" },
    { label: "Myofascial Release", href: "/#specialized-advanced-therapies" },
    { label: "Joint Mobilization", href: "/#specialized-advanced-therapies" },
    { label: "10 Signs You Need Physio", href: "/blog/10-signs-you-need-physiotherapy-nagpur" },
  ],
};

// 120+ Extended SEO Quick Links organized by medical specialty, conditions, therapies & Nagpur localities
const seoDirectoryGroups = {
  "Spine, Back & Neck Care": [
    { label: "Back & Neck Pain Physiotherapy", href: "/services/back-neck-pain-physiotherapy-nagpur" },
    { label: "Severe Back Pain Treatment", href: "/back-pain-physiotherapy-nagpur" },
    { label: "Slipped Disc & Herniation Care", href: "/specialities/spine-rehab/slipped-disc-herniation" },
    { label: "Sciatica & Nerve Pain Relief", href: "/specialities/spine-rehab/sciatica-radiculopathy" },
    { label: "Chronic Neck & Cervical Pain", href: "/specialities/spine-rehab/chronic-neck-pain" },
    { label: "Posture Correction & Ergonomics", href: "/services/back-neck-pain-physiotherapy-nagpur" },
    { label: "Upper Back Muscle Spasm Care", href: "/services/back-neck-pain-physiotherapy-nagpur" },
    { label: "Spine Rehabilitation Overview", href: "/specialities/spine-rehab" },
  ],
  "Joint & Orthopaedic Care": [
    { label: "Knee Osteoarthritis Physio", href: "/specialities/ortho-rehab/osteoarthritis" },
    { label: "Frozen Shoulder Treatment", href: "/specialities/ortho-rehab/frozen-shoulder" },
    { label: "Cervical & Lumbar Spondylosis", href: "/specialities/ortho-rehab/spondylosis-cervical-lumbar" },
    { label: "Post-Joint Replacement Rehab", href: "/specialities/ortho-rehab/post-joint-replacement-rehab" },
    { label: "Plantar Fasciitis Heel Pain", href: "/specialities/ortho-rehab/plantar-fasciitis" },
    { label: "Sports Injury Rehabilitation", href: "/sports-physiotherapy-nagpur" },
    { label: "Post-Fracture Mobility Care", href: "/specialities/ortho-rehab" },
    { label: "Orthopaedic Care Overview", href: "/specialities/ortho-rehab" },
  ],
  "Neuro & Paralysis Care": [
    { label: "Stroke & Hemiplegia Rehab", href: "/specialities/neuro-rehab/stroke-hemiplegia" },
    { label: "Bell's Palsy Facial Therapy", href: "/specialities/neuro-rehab/bells-palsy" },
    { label: "Parkinson's Disease Management", href: "/specialities/neuro-rehab/parkinsons-disease" },
    { label: "Spinal Cord Injury Recovery", href: "/specialities/neuro-rehab/spinal-cord-injuries" },
    { label: "Multiple Sclerosis (MS) Care", href: "/specialities/neuro-rehab/multiple-sclerosis" },
    { label: "Diabetic Neuropathy Therapy", href: "/specialities/neuro-rehab/diabetic-neuropathy" },
    { label: "Neuro Gait & Balance Training", href: "/specialities/neuro-rehab" },
    { label: "Neuro Rehabilitation Overview", href: "/specialities/neuro-rehab" },
  ],
  "Pediatric Physiotherapy": [
    { label: "Child Developmental Delay", href: "/specialities/pediatric-rehab/developmental-delay" },
    { label: "Cerebral Palsy Therapy", href: "/specialities/pediatric-rehab/cerebral-palsy" },
    { label: "Autism Spectrum Disorder (ASD)", href: "/specialities/pediatric-rehab/autism-spectrum-disorder" },
    { label: "Down Syndrome Motor Therapy", href: "/specialities/pediatric-rehab/down-syndrome" },
    { label: "Muscular Dystrophy Support", href: "/specialities/pediatric-rehab/muscular-dystrophy" },
    { label: "Spina Bifida Rehabilitation", href: "/specialities/pediatric-rehab/spina-bifida" },
    { label: "Pediatric Brain Injury Care", href: "/specialities/pediatric-rehab/traumatic-brain-injury-pediatric" },
    { label: "Pediatric Rehabilitation Overview", href: "/specialities/pediatric-rehab" },
  ],
  "Specialized Pediatric Conditions": [
    { label: "Juvenile Arthritis Therapy", href: "/specialities/pediatric-rehab/juvenile-arthritis" },
    { label: "Clubfoot Correction Therapy", href: "/specialities/pediatric-rehab/clubfoot-post-surgical-pediatric" },
    { label: "Brachial Plexus Injury Care", href: "/specialities/pediatric-rehab/brachial-plexus-injury" },
    { label: "Pediatric Toe Walking Therapy", href: "/specialities/pediatric-rehab/autism-spectrum-disorder" },
    { label: "Hypotonia & Low Muscle Tone", href: "/specialities/pediatric-rehab/down-syndrome" },
    { label: "Pediatric Balance & Gait Care", href: "/specialities/pediatric-rehab" },
    { label: "Early Child Milestone Support", href: "/specialities/pediatric-rehab/developmental-delay" },
    { label: "Pediatric Sensory Integration", href: "/specialities/pediatric-rehab/autism-spectrum-disorder" },
  ],
  "Women's Health & Geriatric": [
    { label: "Antenatal & Postnatal Care (ANC/PNC)", href: "/specialities/womens-health-care/anc-pnc-rehabilitation" },
    { label: "Diastasis Recti Correction", href: "/specialities/womens-health-care/diastasis-recti-correction" },
    { label: "Pelvic Floor Strengthening", href: "/specialities/womens-health-care/pelvic-floor-strengthening" },
    { label: "Pregnancy Pelvic & Back Relief", href: "/specialities/womens-health-care" },
    { label: "Elderly Fall Prevention & Balance", href: "/specialities/geriatric-rehab/geriatric-fall-prevention" },
    { label: "Osteoporosis & Bone Health", href: "/specialities/geriatric-rehab/osteoporosis-bone-health" },
    { label: "Senior Mobility & Joint Care", href: "/specialities/geriatric-rehab" },
    { label: "Women's Health Physiotherapy", href: "/specialities/womens-health-care" },
  ],
  "Post-Surgical & Joint Rehab": [
    { label: "Total Knee Replacement Rehab", href: "/specialities/ortho-rehab/post-joint-replacement-rehab" },
    { label: "Hip Replacement Physiotherapy", href: "/specialities/ortho-rehab/post-joint-replacement-rehab" },
    { label: "ACL & Ligament Surgery Rehab", href: "/sports-physiotherapy-nagpur" },
    { label: "Post-Spine Surgery Rehabilitation", href: "/specialities/spine-rehab" },
    { label: "Rotator Cuff Repair Physio", href: "/specialities/ortho-rehab/frozen-shoulder" },
    { label: "Clubfoot Post-Surgical Rehab", href: "/specialities/pediatric-rehab/clubfoot-post-surgical-pediatric" },
    { label: "Post-Fracture Mobility Care", href: "/specialities/ortho-rehab" },
    { label: "Post-Operative Pain Management", href: "/services/back-neck-pain-physiotherapy-nagpur" },
  ],
  "Sports Injury & Performance": [
    { label: "Running & Shin Splints Rehab", href: "/sports-physiotherapy-nagpur" },
    { label: "Tennis & Golfer's Elbow Relief", href: "/sports-physiotherapy-nagpur" },
    { label: "Ankle Sprain & Ligament Tear", href: "/sports-physiotherapy-nagpur" },
    { label: "Hamstring & Quadriceps Strain", href: "/sports-physiotherapy-nagpur" },
    { label: "Shoulder Impingement Therapy", href: "/sports-physiotherapy-nagpur" },
    { label: "Sports Kinesiology Taping", href: "/#specialized-advanced-therapies" },
    { label: "Sports Biomechanical Analysis", href: "/sports-physiotherapy-nagpur" },
    { label: "Athlete Strength & Agility Rehab", href: "/sports-physiotherapy-nagpur" },
  ],
  "Advanced Clinical Modalities": [
    { label: "Robotic Physiotherapy Nagpur", href: "/#robotic-physiotherapy" },
    { label: "Dry Needling Therapy", href: "/#specialized-advanced-therapies" },
    { label: "Cupping Therapy & Decompression", href: "/#specialized-advanced-therapies" },
    { label: "Kinesio Sports Taping", href: "/#specialized-advanced-therapies" },
    { label: "Electrotherapy & IFT Modalities", href: "/#specialized-advanced-therapies" },
    { label: "Hydrotherapy & Aquatic Care", href: "/#specialized-advanced-therapies" },
    { label: "Manual Joint Mobilization", href: "/#specialized-advanced-therapies" },
    { label: "Myofascial Trigger Release", href: "/#specialized-advanced-therapies" },
  ],
  "Nagpur Central & South Areas": [
    { label: "Physiotherapy in Dhantoli", href: "/best-physiotherapy-clinic-nagpur" },
    { label: "Physiotherapy in Kharbi", href: "/best-physiotherapy-center-nagpur" },
    { label: "Home Physio Dharampeth", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Civil Lines", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Ramdaspeth", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Manish Nagar", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Besa & Pipla", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Wardha Road", href: "/home-visit-physiotherapy-nagpur" },
  ],
  "Nagpur East Localities": [
    { label: "Home Physio Nandanvan", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Mahal & Gandhibagh", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Hudkeshwar & Dighori", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Ayodhya Nagar", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Reshim Bagh", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Manewada", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Sakkardara", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Umred Road", href: "/home-visit-physiotherapy-nagpur" },
  ],
  "Nagpur West & South Areas": [
    { label: "Home Physio Trimurti Nagar", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Pratap Nagar", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Laxmi Nagar", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Bajaj Nagar", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Shankar Nagar", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Narendra Nagar", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Somalwada", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Hingna Road", href: "/home-visit-physiotherapy-nagpur" },
  ],
  "Nagpur North Localities": [
    { label: "Home Physio Sadar Bazar", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Byramji Town", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Jaripatka", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Kadbi Chowk", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Sitabuldi", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Chaoni", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Katol Road", href: "/home-visit-physiotherapy-nagpur" },
    { label: "Home Physio Koradi Road", href: "/home-visit-physiotherapy-nagpur" },
  ],
  "Specialist Doctor Directory": [
    { label: "Dr. Tanvi Shah (Senior Neuro PT)", href: "/tanvi-shah-best-physiotherapist-nagpur" },
    { label: "Dr. Ankit (Consultant PT)", href: "/Doctors/DrAnkit" },
    { label: "Dr. Apurva (Consultant PT)", href: "/Doctors/DrApurva" },
    { label: "Dr. Sagar (Consultant PT)", href: "/Doctors/DrSagar" },
    { label: "Dr. Swejal (Consultant PT)", href: "/Doctors/DrSwejal" },
    { label: "Dr. Tejas (Consultant PT)", href: "/Doctors/DrTejas" },
    { label: "Dr. Urvashi (Consultant PT)", href: "/Doctors/DrUrvashi" },
    { label: "Dr. Vagesh (Consultant PT)", href: "/Doctors/DrVagesh" },
  ],
  "Popular SEO Searches & Links": [
    { label: "Best Physiotherapy Clinic Nagpur", href: "/best-physiotherapy-clinic-nagpur" },
    { label: "Best Physiotherapy Center Nagpur", href: "/best-physiotherapy-center-nagpur" },
    { label: "Top Physiotherapists in Nagpur", href: "/top-physiotherapist-nagpur" },
    { label: "Physiotherapy Clinic Near Me", href: "/physiotherapy-clinic-near-me" },
    { label: "Dr. Tanvi Shah (Best Physio Nagpur)", href: "/tanvi-shah-best-physiotherapist-nagpur" },
    { label: "Consultant Physiotherapy Team", href: "/Doctors/DrTanvi" },
    { label: "10 Signs You Need Physiotherapy", href: "/blog/10-signs-you-need-physiotherapy-nagpur" },
    { label: "PhysioPhy Mobile Health App", href: "/physiophy-app" },
  ],
};

const Footer = () => {
  const [showAllLinks, setShowAllLinks] = useState(false);
  const [showSeoDirectory, setShowSeoDirectory] = useState(true);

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
            <div className="qr-code">
              <Image
                src={insta}
                alt="Instagram QR Code"
                width={120}
                height={120}
              />
              <span>Scan to follow on Instagram</span>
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
            <span>{showSeoDirectory ? "Collapse Quick Links" : "Expand All 120+ Quick Links"}</span>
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
        <p>© {new Date().getFullYear()} PhysioPhy. All rights reserved.</p>
        <div className="footer-bottom-links">
          <Link href="/cancellation-refund">Cancellation & Refund</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-conditions">Terms & Conditions</Link>
          <Link href="/shipping-policy">Shipping Policy</Link>
          <Link href="/account-deletion">Account Data Deletion</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
