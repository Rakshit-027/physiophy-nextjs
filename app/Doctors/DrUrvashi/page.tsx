import React from 'react'
import DrUrvashiViewMore from './DrUrvashiViewMore';


export const metadata = {
  title: "Dr. Urvashi Gahukar",
  description: "BPTH | Consultant Orthopedic Physiotherapist, Shri Krishnanagar Branch",
  openGraph: {
    images: ["https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-2.png"],
  },
  icons: {
    icon: 'https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-2.png', // Path to your favicon in the public folder
  },
  alternates: {
    canonical: "https://www.physiophy.com/Doctors/DrUrvashi",
  },
};

const page = () => {
  return (
   <DrUrvashiViewMore/>
  )
}

export default page
