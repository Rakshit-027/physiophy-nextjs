import React from 'react';
import DrTejasViewMore from './DrTejasViewMore';

export const metadata = {
  title: "Dr. Tejas Rathod | Physiotherapist | PhysioPhy",
  description: "Dr. Tejas Rathod is a dedicated physiotherapist specialising in Neuro Rehabilitation, stroke and orthopaedic rehabilitation at PhysioPhy.",
  openGraph: {
    images: ["/doctors/dr-tejas-rathod.png"],
  },
  icons: {
    icon: '/doctors/dr-tejas-rathod.png',
  },
  alternates: {
    canonical: "https://www.physiophy.com/Doctors/DrTejas",
  },
};

const page = () => {
  return <DrTejasViewMore />;
};

export default page;
