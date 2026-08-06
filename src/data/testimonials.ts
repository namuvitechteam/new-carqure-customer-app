// Real reviews from the CarQure app listing on Google Play (4-5 star only).
export interface Testimonial {
  id: string
  name: string
  stars: number
  date: string
  text: string
}

export const testimonials: Testimonial[] = [
  {
    id: 'tamil-selvan',
    name: 'Tamil Selvan',
    stars: 5,
    date: 'Jan 2026',
    text: 'Finally, an app that makes car servicing stress-free! I used CarQure for a full service and the doorstep pickup/drop-off was a lifesaver. Being able to track the progress in real-time gave me total peace of mind. The car came back sparkling and running perfectly. Highly recommend for anyone with a busy schedule!'
  },
  {
    id: 'jai-kumar',
    name: 'Jai Kumar',
    stars: 5,
    date: 'May 2026',
    text: 'Excellent car service experience. The staff were professional, polite, and completed the work on time. They clearly explained the issues and provided quality service at a reasonable cost. My car is running smoothly after the service. Highly satisfied with the overall experience and customer support.'
  },
  {
    id: 'shibu-kr',
    name: 'Shibu K R',
    stars: 5,
    date: 'Feb 2026',
    text: 'Had a great experience with CarQure! The team kept us updated regularly about the car’s status, and the service was top-notch. Impressed with their customer service and problem-solving approach. Would strongly recommend CarQure for anyone looking for a detailed checkup and high-standard servicing.'
  },
  {
    id: 'bala-subramanian',
    name: 'Bala Subramanian',
    stars: 5,
    date: 'Jun 2026',
    text: 'One of the best car service experiences I’ve had. Professional staff, transparent pricing, and quality workmanship. I wish to continue the same.'
  },
  {
    id: 'sudarshan-nadar',
    name: 'Sudarshan Nadar',
    stars: 5,
    date: 'Apr 2026',
    text: 'Great app for car servicing! Booking is simple, and the process is smooth. Really convenient and saves time.'
  },
  {
    id: 'premanand-helen',
    name: 'PremAnand Helen',
    stars: 5,
    date: 'Feb 2026',
    text: 'I had a lot of scratches on my car and repaired them via CarQure at this service center. My scratch service was done on time and my car looks very shiny with no scratches. I strongly recommend CarQure for car service.'
  },
  {
    id: 'chandramohan-t',
    name: 'Chandramohan T',
    stars: 5,
    date: 'Jun 2026',
    text: 'Excellent customer service from Mr. Rakesh. Am very much satisfied with his follow-up till the car delivery. Thanks to Rakesh and the CarQure team. All the best!'
  },
  {
    id: 'imran-othman',
    name: 'Imran Othman',
    stars: 4,
    date: 'Jun 2026',
    text: 'CarQure very quickly responded and the service person was nice. They explained everything upfront before proceeding with the service. Pickup of the car was also good.'
  }
]
