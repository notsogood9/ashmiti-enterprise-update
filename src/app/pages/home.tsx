import React from 'react'
import Hero from '../componets/hero'
import ServicesOverview from '../componets/service'
import FeaturedProducts from '../componets/featured'
import AboutUs from '../componets/about'
import Stats from '../componets/stats'
import Blogs from '../componets/blogs'
import CTA from '../componets/cta'
import Industries from '../componets/industries'
import GoogleReviewsSection from '../componets/GoogleReviewsSection'

const Home = () => {
  return (
    <div className='homepage w-full overflow-x-hidden'>
      <Hero />
      <AboutUs />
      <Stats />
      <ServicesOverview />
      <FeaturedProducts />
      <Industries />
      <GoogleReviewsSection />
      <Blogs />
      <CTA />
    </div>
  )
}

export default Home
