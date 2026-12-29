import React from 'react'
import DrSagarViewmore from './DrSagarViewmore'
export const metadata = {
  title: "Dr. Sagar Sawlani",
  description: "BPTH | Consultant Physiotherapist",
  openGraph: {
    images: ["https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/sagar-crop.png"],
  },
  icons: {
    icon: 'https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/sagar-crop.png', // Path to your favicon in the public folder
  },
  alternates: {
    canonical: "https://www.physiophy.com/Doctors/DrSagar",
  },
};

const page = () => {
  return (
   <DrSagarViewmore/>
  )
}

export default page
