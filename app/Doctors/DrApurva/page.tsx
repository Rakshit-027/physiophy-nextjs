import React from 'react';
import DrApurvaViewMore from './DrApurvaViewMore';

export const metadata = {
  title: "Dr. Apurva Teltumbade | Physiotherapist | PhysioPhy",
  description: "Dr. Apurva Teltumbade, graduated from Datta Meghe College of Physiotherapy, MUHS, is an enthusiastic physiotherapist specializing in clinical and home-based rehabilitation.",
  openGraph: {
    images: ["/doctors/dr-apurva-teltumbade.png"],
  },
  icons: {
    icon: '/doctors/dr-apurva-teltumbade.png',
  },
  alternates: {
    canonical: "https://www.physiophy.com/Doctors/DrApurva",
  },
};

const page = () => {
  return <DrApurvaViewMore />;
};

export default page;
