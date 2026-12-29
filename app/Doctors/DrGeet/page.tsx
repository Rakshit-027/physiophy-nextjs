import React from 'react'
import DrGeetViewMore from './DrGeetViewMore'
// Define metadata with favicon
export const metadata = {
  title: "Dr. Geet Katariya",
  description: "MBBS, MD Radiology | Chairperson, PhysioPhy",
  openGraph: {
    images: [
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-3.png",
    ],
  },
  icons: {
    icon: 'https://physiophy.com/_next/image?url=https%3A%2F%2Fzlmsmdibvnnhxthvdhhf.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2FScrollSlider%2Fdocs%2Fcropped_image%2520(3).png&w=384&q=75', // Path to your favicon in the public folder
  },
  alternates: {
    canonical: "https://www.physiophy.com/Doctors/DrGeet",
  },
};


const page = () => {
  return (
   <DrGeetViewMore/>
  )
}

export default page
