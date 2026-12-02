import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded'

const Brand = ({ light = false, compact = false }) => (
  <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.1, color: light ? '#FFFFFF' : 'primary.dark', minWidth: 0 }}>
    <Box sx={{ width: compact ? 34 : 40, height: compact ? 34 : 40, display: 'grid', placeItems: 'center', border: '1px solid', borderColor: light ? 'rgba(255,255,255,.58)' : 'rgba(12,83,100,.38)', borderRadius: '50%', flexShrink: 0 }}>
      <TravelExploreRoundedIcon sx={{ fontSize: compact ? 20 : 23 }} />
    </Box>
    <Box component="span" sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
      <Typography component="span" sx={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: compact ? '0.86rem' : '0.98rem', fontWeight: 700, letterSpacing: '0.12em', lineHeight: 1.18, whiteSpace: 'nowrap' }}>
        HORIZONTE
      </Typography>
      <Typography component="span" sx={{ fontSize: compact ? '0.56rem' : '0.62rem', fontWeight: 600, letterSpacing: '0.31em', lineHeight: 1.5, whiteSpace: 'nowrap' }}>
        EXQUISITO
      </Typography>
    </Box>
  </Box>
)

export default Brand
