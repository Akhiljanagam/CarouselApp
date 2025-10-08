import './App.css'
import Carousel, { type CarouselItem } from './components/Carousel'

function App() {
  const items: CarouselItem[] = [
    {
      id: '1',
      imageSrc: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop',
      title: 'Misty Mountains',
      description: 'A tranquil morning unfolds over the alpine range with low-lying clouds.'
    },
    {
      id: '2',
      imageSrc: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400&auto=format&fit=crop',
      title: 'Desert Dunes',
      description: 'Golden dunes shaped by the wind, stretching towards the horizon.'
    },
    {
      id: '3',
      imageSrc: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1400&auto=format&fit=crop',
      title: 'Forest Trail',
      description: 'Sun-dappled path winding through ancient pines and ferns.'
    }
  ]

  return (
    <div>
      <h1>Carousel</h1>
      <Carousel
        items={items}
        imageDurationMs={2500}
        contentDurationMs={1800}
        transitionMs={600}
      />
    </div>
  )
}

export default App
