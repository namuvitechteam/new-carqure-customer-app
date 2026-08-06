import bodyCareAnim from '../assets/lottie/a-mechanic-is-fixing-the-bonnet-of-a-car.json'
import acServiceAnim from '../assets/lottie/the-worker-is-looking-at-the-car.json'
import detailingAnim from '../assets/lottie/the-boy-is-washing-the-car.json'
import restorationAnim from '../assets/lottie/the-vehicle-is-being-repaired-in-the-workshop.json'

export type ServiceIconMap = Record<string, any>

export const serviceIcons: ServiceIconMap = {
  'Body Care': bodyCareAnim,
  'AC Service': acServiceAnim,
  Detailing: detailingAnim,
  'Full Body Restoration': restorationAnim
}
