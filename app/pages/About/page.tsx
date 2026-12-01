import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: "About Us | PhysioPhy Physiotherapy Clinic Nagpur",
  description: "Meet our team of certified physiotherapists in Nagpur specializing in pain relief, neuro rehab, and robotic physiotherapy.",
  alternates: {
    canonical: "https://www.physiophy.com/pages/About",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}