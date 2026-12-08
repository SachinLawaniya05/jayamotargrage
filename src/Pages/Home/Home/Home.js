import React, { useEffect, useRef } from 'react'
import useTitle from '../../../hooks/useTitle'
import About from '../About/About'
import Banner from '../Banner/Banner'
import Contact from '../Contact/Contact'
import Services from '../Services/Services'
import BookingSteps from './BookingSteps'
import ServiceHighlights from './ServiceHighlights'
import TestimonialsAndFaq from './TestimonialsAndFaq'

const Home = () => {
  const homeRef = useRef(null)
  useTitle('Home')

  useEffect(() => {
    const homePage = homeRef.current
    if (!homePage) return undefined

    const revealItems = homePage.querySelectorAll('[data-reveal]')
    if (typeof window.IntersectionObserver === 'undefined') {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }

    homePage.classList.add('motion-ready')
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => {
      observer.disconnect()
      homePage.classList.remove('motion-ready')
    }
  }, [])

  return (
    <div className='home-page' ref={homeRef}>
      <Banner />
      <ServiceHighlights />
      <Services />
      <BookingSteps />
      <About />
      <TestimonialsAndFaq />
      <Contact />
    </div>
  )
}

export default Home
