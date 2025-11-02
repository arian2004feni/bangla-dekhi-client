import { motion } from "motion/react";
import React, { useEffect, useState } from "react";
const images = [
  "/images/hero1.jpg",
  "/images/hero2.jpeg",
  "/images/hero3.jpeg",
  "/images/hero4.jpeg",
  "/images/hero5.jpeg",
  "/images/hero6.jpeg",
];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [loadedImages, setLoadedImages] = useState([]);

  // Preload images on component mount
  useEffect(() => {
    const preloaded = [];
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        preloaded.push(src);
        if (preloaded.length === images.length) {
          setLoadedImages(preloaded);
        }
      };
    });
  }, []);
  // Slider effect
  useEffect(() => {
    if (loadedImages.length === 0) return; // wait until images are loaded
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % loadedImages.length);
    }, 8000); // change every 7 seconds
    return () => clearInterval(interval);
  }, [loadedImages]);

  return (
    <>
      <div id="hero" className="hero relative min-h-screen overflow-hidden">
        {loadedImages.length > 0 && (
          <motion.div
            key={currentImage}
            className="absolute inset-0"
            initial={{ opacity: 0.5, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.5, scale: 1.15 }}
            transition={{
              // Per property durations
              opacity: { duration: 2, ease: "easeInOut" }, // fade in/out in 1s
              scale: { duration: 5, ease: "easeOut" }, // zoom in/out slowly in 5s
            }}
            style={{
              backgroundImage: `url(${loadedImages[currentImage]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}
        <div className="absolute inset-0 bg-black/65"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-3xl">
            <h1 className="mb-5 text-7xl font-bold font-heading">
              Experience Bangladesh Beyond Expectations
            </h1>
            <p className="mb-5">
              Every corner surprises, every experience inspires, and every
              journey transforms you. Find your balance amidst thrilling
              landscapes and peaceful escapes across Bangladesh. Ancient
              temples, flowing rivers, and lively streets tell tales that only
              the brave explore.
            </p>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
