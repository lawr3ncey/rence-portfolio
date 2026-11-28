import React, { useState, useEffect, useRef } from 'react';
import ProfileCard from "./profilecard"

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = heroRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section className="py-16 md:py-24 px-4 sm:px-8 md:px-12 lg:px-24">

      {/* Beige background block - hidden on mobile, visible on larger screens */}

      {/* Content */}
      <div 
        ref={heroRef}
        className={`flex flex-col md:flex-row items-center w-full gap-6 md:gap-[4%] justify-center sm:px-8 md:px-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >

        {/* Left - Profile Card */}
        <div className={`transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
        }`}>
          <ProfileCard />
        </div>

        {/* Right - Hero Content */}
        <div className={`max-w-xl text-center md:text-left transition-all duration-1000 delay-400 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
        }`}>
          <h1 className="mb-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Technical Project Lead &amp; Full-Stack Engineer
          </h1>

          <div className="space-y-3 text-sm leading-relaxed text-gray-600">
            <p>
              I lead the NexHRIS department at NexVision Innovations Inc., managing the engineering
              team and overseeing delivery across the company’s HR and payroll systems.
            </p>
            <p>
              On NexHRIS SaaS, I guide architecture across Next.js, Express, and PostgreSQL,
              build automated test pipelines with Jenkins, and coordinate database migrations and production releases.
            </p>
          </div>

          <a
            href="#certifications"
            className="my-5 block rounded-lg border border-blue-200 bg-white px-4 py-3 hover:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span className="block text-sm font-semibold text-blue-700">Professional Certificates</span>
            <ul className="mt-1 space-y-1 text-sm text-gray-800">
              <li>Microsoft Full-Stack Developer</li>
              <li>IBM DevOps and Software Engineering</li>
            </ul>
          </a>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4 md:justify-start">
            <a href="#resume" className="btn-primary text-sm sm:text-base text-center">
              My Resume
            </a>

            <a href="#projects" className="btn-secondary text-sm text-center">
              My Portfolio
            </a>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
