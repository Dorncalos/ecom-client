import './SlidePhotos.scss'
import shoe from '../../images/image 3.jpg'
import brown from '../../images/image 1.jpg'
import laptop from '../../images/download (1).jpg'
import shirt from '../../images/download (6).jpg'
import { useEffect, useState } from 'react'
import {useSwipeable} from 'react-swipeable'
import { GrPrevious, GrNext } from 'react-icons/gr'

const images = [
        {src: shoe, thumb: shoe},
        {src: brown, thumb: brown},
        {src: laptop, thumb: laptop},
        {src: shirt, thumb: shirt},
        {src: brown, thumb: brown},
        {src: laptop, thumb: laptop},
        {src: brown, thumb: brown},
        {src: laptop, thumb: laptop},
        {src: shirt, thumb: shirt},
        {src: brown, thumb: brown},
        {src: laptop, thumb: laptop},
        {src: shirt, thumb: shirt},
        {src: laptop, thumb: laptop},
        {src: shirt, thumb: shirt},
    ]

const SlidePhotos = () => {

    const [current, setCurrent] = useState(0)
    const length = images.length

    const nextSlide = () => setCurrent((current + 1) % length)
    const prevSlide = () => setCurrent((current - 1 + length) % length)

    useEffect(() => {
      const timer = setInterval(nextSlide, 3000)
      return () => clearInterval(timer)

    }, [current])

    const handlers = useSwipeable({
      onSwipeLeft: nextSlide,
      onSwipeRight: prevSlide,
      preventDefaultTouchMoveEvent: true,
      trackMouse: true,
    })

  return (
    <div className="slide-photos" {...handlers}>
       <button className="arrow left" onClick={prevSlide}><GrPrevious /></button>
       <div className="slide-content">
        <img src={images[current].src} alt="#" className="main-image" />
       </div>
       <button className="arrow right" onClick={nextSlide}><GrNext /></button>

       <div className="thumbnails">
        <div className="thumbnail-con">
          {images.map((img, index) => (
            <img 
                key={index}
                src={img.thumb}
                alt={`Thumb ${index}`}
                className={`thumbnail ${index === current ? 'active' : ''}`}
                onClick={() => setCurrent(index)}
            />
          ))}
        </div>
       </div>
    </div>
  )
}

export default SlidePhotos
