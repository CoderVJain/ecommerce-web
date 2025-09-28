import React from 'react'
import MainCarousel from '../../components/HomeCarousel/MainCarousel.jsx'
import HomeSectionCarousel from '../../components/HomeSectionCarousel/HomeSectionCarousel'

const HomePage = () => {
  return (
    <div>
      <MainCarousel />

      {/* Section with container (still centered content like banners, categories etc.) */}
      <div className="py-20 space-y-10 flex flex-col justify-center px-5 lg:px-10">
        {/* Make this one full-width */}
        <div className="w-full">
          <HomeSectionCarousel sectionName="Mens Kurta"/>
        </div>

        {/* If you want others also full width, keep them outside a fixed-width container */}
        <div className="w-full">
          <HomeSectionCarousel sectionName="mens_kurta"/>
        </div>

        <div className="w-full">
          <HomeSectionCarousel sectionName="mens_kurta"/>
        </div>

        <div className="w-full">
          <HomeSectionCarousel sectionName="mens_kurta"/>
        </div>
      </div>
    </div>
  )
}

export default HomePage
