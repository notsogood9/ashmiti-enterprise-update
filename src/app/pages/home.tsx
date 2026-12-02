import React from 'react'
import Hero from '../componets/hero'
import ServicesOverview from '../componets/service'
import FeaturedProducts from '../componets/featured'
import AboutUs from '../componets/about'
import Stats from '../componets/stats'
import Blogs from '../componets/blogs'
import CTA from '../componets/cta'
import TestimonialSection from '../componets/testimonialSection';
import Industries from '../componets/industries'

const home = () => {
  return (
    <div className='w-full overflow-x-hidden'>
      <Hero />
      <AboutUs />
      <Stats />
      {/* <WhyChooseUs /> */}
      <ServicesOverview />
      <Industries />
      {/* <Process /> */}

      <FeaturedProducts />
      <TestimonialSection />
      <CTA />
      <Blogs />
    </div>
  )
}

export default home