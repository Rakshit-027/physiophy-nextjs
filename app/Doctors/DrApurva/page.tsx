import React from 'react';
import DrApurvaViewMore from './DrApurvaViewMore';

export const metadata = {
  title: "Dr. Apurva Teltumbade | Physiotherapist | PhysioPhy",
  description: "Dr. Apurva Teltumbade, graduated from Datta Meghe College of Physiotherapy, MUHS, is an enthusiastic physiotherapist specializing in clinical and home-based rehabilitation.",
  openGraph: {
    images: ["https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-apurva-teltumbade.png"],
  },
  icons: {
    icon: 'https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-apurva-teltumbade.png',
  },
  alternates: {
    canonical: "https://www.physiophy.com/Doctors/DrApurva",
  },
};

const page = () => {
  return <DrApurvaViewMore />;
};

export default page;
