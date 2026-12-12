import type { Metadata } from 'next'
export const metadata: Metadata = { robots: { index: false, follow: true } }
import AgroelhoHome from '../AgroelhoHome'
import './theme.css'

export default function AlternativeHome() {
  return (
    <div className="light-edition">
      <AgroelhoHome />
    </div>
  )
}
