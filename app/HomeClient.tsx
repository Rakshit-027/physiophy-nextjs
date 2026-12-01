"use client";

import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import Homee from "@/app/pages/Home/page";
import PatientVideos from "@/app/components/PatientVideos/PatientVideos";
import InfiniteCardSlider from "@/app/components/InfiniteCardSlider/InfiniteCardSlider";
import Contact from "@/app/pages/Contact/page";
import Footer from "@/app/components/Footer/Footer";
import BookAppointment from "../app/pages/Bookappoitment/page";
import HomeVisitSection from "@/app/components/HomeSections/HomeVisitSection";
import SpecializedAdvancedTherapies from "@/app/components/SolutionsShowcase/SpecializedAdvancedTherapies";
import Founder from "@/app/components/Founder/Founder";
import { ParallaxLayers, ParallaxLayer } from "@/components/ui/parallax-layers";

export default function HomeClient() {
  // Define refs and inView states for each section
  const { ref: homeRef, inView: homeInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: videosRef, inView: videosInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: sliderRef, inView: sliderInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: appointmentRef, inView: appointmentInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: contactRef, inView: contactInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: homeVisitRef, inView: homeVisitInView } = useInView({ threshold: 0.3, triggerOnce: false });

  // Update document title based on visible section
  useEffect(() => {
    let activeTitle = "Physiophy | Best Neurophysiotherapy in Nagpur";
    if (homeInView) {
      activeTitle = "Physiophy | Home";
    } else if (videosInView) {
      activeTitle = "Physiophy | Patient Videos";
    } else if (sliderInView) {
      activeTitle = "Physiophy | Images ";
    } else if (appointmentInView) {
      activeTitle = "Physiophy | Book Appointment";
    } else if (contactInView) {
      activeTitle = "Physiophy | Contact Us";
    } else if (homeVisitInView) {
      activeTitle = "PhysioPhy App | Home Visits & Digital Physiotherapy";
    }

    document.title = activeTitle;
  }, [
    homeInView,
    videosInView,
    sliderInView,
    appointmentInView,
    contactInView,
    homeVisitInView,
  ]);

  return (
    <div className="page-container">
        <section id="home" ref={homeRef}>
          <Homee />
        </section>
    
        <ParallaxLayers>
          <ParallaxLayer offset={[-18, 18]}>
            <section id="patient-videos" ref={videosRef}>
              <PatientVideos />
            </section>
          </ParallaxLayer>
        </ParallaxLayers>
        <ParallaxLayers>
          <ParallaxLayer offset={[-14, 14]}>
            <section id="home-visit" ref={homeVisitRef}>
              <HomeVisitSection />
            </section>
          </ParallaxLayer>
        </ParallaxLayers>
        <ParallaxLayers>
          <ParallaxLayer offset={[-16, 16]}>
            <section id="infinite-slider" ref={sliderRef}>
              <InfiniteCardSlider />
            </section>
          </ParallaxLayer>
        </ParallaxLayers>
        <section id="bookappointment" ref={appointmentRef}>
          <BookAppointment />
        </section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SpecializedAdvancedTherapies />
        </div>
        <Founder />
        <section id="contact" ref={contactRef}>
          <Contact />
        </section>
        <Footer />
      </div>
  );
}
