import carousel1 from '../assets/Carousel-1.jpg'
import carousel2 from '../assets/Carousel-2.jpg'

// First two slides are CarQure's own images; the rest are hotlinkable CDN
// images (Pexels/Unsplash resize on the fly via the w= param).
export const heroCarouselImages = [
  {
    src: carousel1,
    alt: 'CarQure technicians at work in the workshop'
  },
  {
    src: carousel2,
    alt: 'CarQure technician servicing a car'
  },
  {
    src: 'https://images.pexels.com/photos/4489749/pexels-photo-4489749.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Mechanic examining a car undercarriage in a garage'
  },
  {
    src: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=1600&q=80',
    alt: 'Mechanic working on a car engine bay'
  },
  {
    src: 'https://images.unsplash.com/photo-1643701079732-3b1c7a797e3d?auto=format&fit=crop&w=1600&q=80',
    alt: 'Mechanic working underneath a vehicle in a workshop'
  }
]

export const premiumCarImages = [
  {
    src: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=1600&q=80',
    alt: 'Black sedan on a dark background'
  },
  {
    src: 'https://images.unsplash.com/photo-1626621394541-b9a48e35a95d?auto=format&fit=crop&w=1600&q=80',
    alt: 'Black car in a dark studio'
  },
  {
    src: 'https://images.unsplash.com/photo-1645400379459-f6fd3d963fd4?auto=format&fit=crop&w=1600&q=80',
    alt: 'Black sports car with dramatic low-key lighting'
  },
  {
    src: 'https://images.unsplash.com/photo-1632823469850-2f77dd9c7f93?auto=format&fit=crop&w=1600&q=80',
    alt: 'Detailer polishing the hood of a premium car'
  }
]
