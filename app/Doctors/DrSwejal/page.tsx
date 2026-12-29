import React from 'react';
import DrSwejalViewMore from './DrSwejalViewMore';

export const metadata = {
  title: "Dr. Swejal Wankhade | Physiotherapist | PhysioPhy",
  description: "Dr. Swejal Wankhade is a dedicated physiotherapist graduated from Rashtrasant Janardhan Swami College of Physiotherapy, MUHS, specializing in musculoskeletal, neurological, paediatric and post-operative rehab.",
  openGraph: {
    images: ["https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-swejal-wankhade.png"],
  },
  icons: {
    icon: 'https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-swejal-wankhade.png',
  },
  alternates: {
    canonical: "https://www.physiophy.com/Doctors/DrSwejal",
  },
};

const page = () => {
  return <DrSwejalViewMore />;
};

export default page;
