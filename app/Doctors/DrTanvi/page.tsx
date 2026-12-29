import React from 'react'
import DrTanviViewMore from './DrTanviViewMore';

export const metadata = {
  title: "Dr. Tanvi Geet Kataria",
  description: "MPTH Neuro | Founder, PhysioPhy",
  openGraph: {
    images: ["https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-1.png"],
  },
  icons: {
    icon: 'https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-1.png', // Path to your favicon in the public folder
  },
  alternates: {
    canonical: "https://www.physiophy.com/Doctors/DrTanvi",
  },
};

const page = () => {
  return (
   <DrTanviViewMore/>
  )
}

export default page
