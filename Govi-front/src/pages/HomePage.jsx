import React from 'react'
import HeroSection from '../components/home/HeroSection.jsx'
import CategoryCard from '../components/home/CategoryCard.jsx'
import FeaturedProducts from '../components/home/FeaturedProducts.jsx'
import Advertisement from '../components/home/Advertisement.jsx'
function HomePage() {
  return (
    <div>
    <HeroSection />
    <CategoryCard />
    <FeaturedProducts />
    <Advertisement />
    </div>
  )
}

export default HomePage