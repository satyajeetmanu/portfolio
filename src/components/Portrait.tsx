import { profile } from '../data/portfolio'

export function Portrait() {
  return (
    <img src={profile.photo} alt={profile.name} width="612" height="787" fetchPriority="high"
      className="ml-auto aspect-[4/5] h-auto w-full max-w-[204px] rounded-lg object-cover" />
  )
}
