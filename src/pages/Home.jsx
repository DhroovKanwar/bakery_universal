import Hero from '../components/home/Hero'
import Categories from '../components/home/Categories'
import FeaturedProducts from '../components/home/FeaturedProducts'
import WhyChooseUs from '../components/home/WhyChooseUs'
import AboutBakery from '../components/home/AboutBakery'
import Testimonials from '../components/home/Testimonials'
import InstagramGallery from '../components/home/InstagramGallery'
import Newsletter from '../components/home/Newsletter'
// import Greeting from '../components/common/Greeting'

export default function Home() {
// const name = "John Doe" // Replace with your actual name 

  return (
    <>
      <Hero />
       {/* <h1>Hello, mera naam {name} hai</h1> */}
{/* <Greeting name="John sds" value={1} /> Replace "John Doe" with your actual name */}
      <Categories />
      <FeaturedProducts />
      <WhyChooseUs />
      <AboutBakery />
      <Testimonials />
      <InstagramGallery />
      <Newsletter />
    </>
  )
}
