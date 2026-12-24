import React from 'react'
import Hero from '../componets/hero'
import HomeWhatWeDo from '../componets/HomeWhatWeDo'
import ServicesOverview from '../componets/service'
import FeaturedProducts from '../componets/featured'
import AboutUs from '../componets/about'
import Stats from '../componets/stats'
import Blogs from '../componets/blogs'
import CTA from '../componets/cta'
import Industries from '../componets/industries'
import GoogleReviewsSection from '../componets/GoogleReviewsSection'
import HomeClienteleMarquee from '../componets/HomeClienteleMarquee'
import ScrollReveal from '../componets/ScrollReveal'

const Home = () => {
  return (
    <div className='homepage w-full overflow-x-hidden'>
      <Hero />
      <ScrollReveal><HomeWhatWeDo /></ScrollReveal>
      <ScrollReveal><Stats /></ScrollReveal>
      <ScrollReveal><ServicesOverview /></ScrollReveal>
      <ScrollReveal><FeaturedProducts /></ScrollReveal>
      <ScrollReveal><AboutUs /></ScrollReveal>
      <ScrollReveal><Industries /></ScrollReveal>
      <ScrollReveal><GoogleReviewsSection /></ScrollReveal>
      <ScrollReveal><HomeClienteleMarquee /></ScrollReveal>
      <ScrollReveal><Blogs /></ScrollReveal>
      <ScrollReveal><CTA /></ScrollReveal>
    </div>
  )
}

export default Home
