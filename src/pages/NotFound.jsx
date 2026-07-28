import { Link } from 'react-router-dom'
import Container from '../components/common/Container'
import Squiggle from '../components/common/Squiggle'

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32 text-center">
      <span className="font-display text-7xl sm:text-8xl text-ink/15">404</span>
      <h1 className="font-display text-3xl text-ink mt-4">This one didn&apos;t make it out of the oven</h1>
      <div className="flex justify-center"><Squiggle className="mt-4" /></div>
      <p className="text-ink-soft mt-4 max-w-sm mx-auto">
        The page you&apos;re looking for doesn&apos;t exist, or may have been moved.
      </p>
      <Link to="/" className="btn-primary mt-8 inline-flex">
        Back to Home
      </Link>
    </Container>
  )
}
