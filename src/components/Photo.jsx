import { useState } from 'react'
import { asset } from '../config.js'

// Shows the photo, or a pretty placeholder if the file is missing
export default function Photo({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`photo-fallback ${className}`} role="img" aria-label={alt}>
        <span>📷</span>
        <small>Add your photo in public/{src}</small>
      </div>
    )
  }
  return (
    <img
      className={className}
      src={asset(src)}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
