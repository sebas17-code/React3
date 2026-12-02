import { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import LandscapeRoundedIcon from '@mui/icons-material/LandscapeRounded'

const TravelImage = ({
  src,
  alt,
  height = '100%',
  width = '100%',
  loading = 'lazy',
  fetchPriority = 'auto',
  sizes = '(max-width: 768px) 100vw, 50vw',
  objectPosition = 'center',
  overlay = false,
  fallbackLabel = 'Horizonte Exquisito',
  sx,
}) => {
  const [failed, setFailed] = useState(false)
  const srcSet = src?.includes('images.unsplash.com')
    ? [480, 768, 1200, 1800, 2200].map((widthValue) => `${src.replace(/([?&]w=)\d+/, `$1${widthValue}`)} ${widthValue}w`).join(', ')
    : undefined

  if (failed) {
    return (
      <Box role="img" aria-label={alt} sx={{ width, height, minHeight: 140, display: 'grid', placeItems: 'center', background: 'linear-gradient(145deg, #DCEFED 0%, #A7D2CB 48%, #0C5364 100%)', color: '#FFFFFF', ...sx }}>
        <Box sx={{ display: 'grid', justifyItems: 'center', gap: 0.6 }}>
          <LandscapeRoundedIcon sx={{ fontSize: 34, opacity: 0.85 }} />
          <Typography variant="caption" sx={{ color: 'inherit', letterSpacing: '0.08em' }}>{fallbackLabel}</Typography>
        </Box>
      </Box>
    )
  }

  return (
    <Box sx={{ position: 'relative', width, height, overflow: 'hidden', ...sx }}>
      <Box
        component="img"
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        onError={() => setFailed(true)}
        sx={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition, transition: 'transform .8s cubic-bezier(.2,.7,.2,1)' }}
      />
      {overlay && <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(9,34,42,.05) 20%, rgba(9,34,42,.58) 100%)' }} />}
    </Box>
  )
}

export default TravelImage
