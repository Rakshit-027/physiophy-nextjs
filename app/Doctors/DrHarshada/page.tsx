import React from 'react';
import DrHarshadaViewMore from './DrHarshadaViewMore';

export const metadata = {
  title: "Dr. Harshada Bawanthade | Physiotherapist | PhysioPhy",
  description: "Dr. Harshada Bawanthade is a dedicated physiotherapist graduated from Shri K. R. Pandav College of Physiotherapy (MUHS), certified in Dry Needling, NDT/Bobath, Cupping Therapy, and IASTM.",
  openGraph: {
    images: ["/doctors/dr-harshada-bawanthade.png"],
  },
  icons: {
    icon: '/doctors/dr-harshada-bawanthade.png',
  },
  alternates: {
    canonical: "https://www.physiophy.com/Doctors/DrHarshada",
  },
};

const page = () => {
  return <DrHarshadaViewMore />;
};

export default page;
