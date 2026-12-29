import React from 'react'
import DrVageshViewMore from './DrVageshViewMore';


export const metadata = {
  title: "Dr. Vagesh Katariya",
  description: "Pediatrician | Director, PhysioPhy",
  openGraph: {
    images: ["https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-4.png"],
  },
  icons: {
    icon: 'https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-4.png', // Path to your favicon in the public folder
  },
  alternates: {
    canonical: "https://www.physiophy.com/Doctors/DrVagesh",
  },
};

const page = () => {
  return (
   <DrVageshViewMore/>
  )
}

export default page
