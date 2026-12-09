import { useState } from 'react'
import Drawing from './Drawing.jsx'

export default function Picture({ product, src, alt, eager }) {
  const [state, setState] = useState('loading')
  return (
    <span className={`picture ${state}`}>
      {state !== 'loaded' && (
        <span className="drawing" role={alt ? 'img' : undefined} aria-label={alt || undefined}>
          <Drawing product={product} />
        </span>
      )}
      {state !== 'failed' && (
        <img src={src} alt={alt} width="600" height="600" decoding="async" loading={eager ? 'eager' : 'lazy'}
          onLoad={() => setState('loaded')} onError={() => setState('failed')} />
      )}
    </span>
  )
}
