import React from 'react'
import MainCarousel from '../../components/HomeCarousel/MainCarousel.jsx'
import HomeSectionCarousel from '../../components/HomeSectionCarousel/HomeSectionCarousel'

const HomePage = () => {
  return (
    <div>
      <MainCarousel/> {/* This should be a direct child of the main div */}
      <div className="container py-20 space-y-10 flex flex-col justify-center px-5 lg:px-10">
        {/* All other content goes inside this container */}
        <HomeSectionCarousel sectionName="Mens Kurta"/>
        <HomeSectionCarousel sectionName="mens_kurta"/>
        <HomeSectionCarousel sectionName="mens_kurta"/>
        <HomeSectionCarousel sectionName="mens_kurta"/>
      </div>
    </div>
  )
}

export default HomePage