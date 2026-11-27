"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import Navbar from "@/app/components/Navbar/Navbar";
import Homee from "@/app/pages/Home/page";
import PatientVideos from "@/app/components/PatientVideos/PatientVideos";
import InfiniteCardSlider from "@/app/components/InfiniteCardSlider/InfiniteCardSlider";
import Contact from "@/app/pages/Contact/page";
import Footer from "@/app/components/Footer/Footer";
import BookAppointment from "../app/pages/Bookappoitment/page"; // Corrected 
import HomeVisitSection from "@/app/components/HomeSections/HomeVisitSection";
import SpecializedAdvancedTherapies from "@/app/components/SolutionsShowcase/SpecializedAdvancedTherapies";
import Founder from "@/app/components/Founder/Founder";
import { ParallaxLayers, ParallaxLayer } from "@/components/ui/parallax-layers";

export async function generateMetadata() {
  return {
    title: "Physiophy | Home",
    description: "Welcome to Physiophy, your trusted partner in physiotherapy and rehabilitation.",
  };
}

export default function HomeClient() {
  // Define refs and inView states for each section
  const { ref: homeRef, inView: homeInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: videosRef, inView: videosInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: sliderRef, inView: sliderInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: appointmentRef, inView: appointmentInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: contactRef, inView: contactInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: homePhysioRef, inView: homePhysioInView } = useInView({ threshold: 0.3, triggerOnce: false });
  const { ref: homeVisitRef, inView: homeVisitInView } = useInView({ threshold: 0.3, triggerOnce: false });

  // Debugging logs to verify inView states
  useEffect(() => {
    console.log("Home in view:", homeInView);
    console.log("Patient Videos in view:", videosInView);
    console.log("Infinite Slider in view:", sliderInView);
    console.log("Book Appointment in view:", appointmentInView);
    console.log("Contact in view:", contactInView);
  }, [
    homeInView,
    videosInView,
    sliderInView,
    appointmentInView,
    contactInView,
  ]);

  // Update document title based on visible section
  useEffect(() => {
    let activeTitle = "Physiophy | Best Neurophysiotherapy in Nagpur"; // Fallback title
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
    } else if (homePhysioInView) {
      activeTitle = "PhysioPhy | Home Physiotherapy";
    } else if (homeVisitInView) {
      activeTitle = "PhysioPhy App | Home Visits & Digital Physiotherapy";
    }

    document.title = activeTitle;
    console.log("Updated title:", activeTitle); // Debug title changes

    // Persist title during hydration
    const persistTitle = () => {
      if (document.title !== activeTitle) {
        document.title = activeTitle;
        console.log("Persisted title:", activeTitle);
      }
    };

    // Check title periodically to prevent override
    const interval = setInterval(persistTitle, 1000);
    return () => clearInterval(interval);
  }, [
    homeInView,
    videosInView,
    sliderInView,
    appointmentInView,
    contactInView,
    homePhysioInView,
    homeVisitInView,
  ]);

  return (
    <>
      <Navbar />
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
    </>
  );
}
