import { Box, Button, Grid, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

interface HeroProps {
  Title: string
  subTitle: string
  destakTitle: string
  imageHero: string
  boxTitle: string
  boxSub: string
  boxText: string
}

export default function Hero({
  Title,
  destakTitle,
  subTitle,
  imageHero,
  boxTitle,
  boxSub,
  boxText,
}: HeroProps) {
  return (
    <Box
      sx={{
        overflow: 'hidden',
        border: 1,
        borderColor: 'divider',
        borderRadius: 4,
        bgcolor: 'background.paper',
      }}
    >
      <Grid container alignItems="center">
        <Grid item xs={12} md={6}>
          <Box sx={{ p: { xs: 3, sm: 5, lg: 7 } }}>
            <Typography
              variant="overline"
              sx={{ color: 'secondary.main', fontWeight: 800, letterSpacing: 1.2 }}
            >
              {boxTitle}
            </Typography>
            <Typography
              component="h1"
              variant="h2"
              sx={{
                mt: 1,
                fontSize: { xs: '2.5rem', sm: '3.25rem', lg: '3.75rem' },
                lineHeight: 1.08,
              }}
            >
              {Title}{' '}
              <Box component="span" sx={{ color: 'secondary.main' }}>
                {destakTitle}
              </Box>
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ mt: 2, fontWeight: 500 }}
            >
              {subTitle}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 480 }}>
              {boxText} {boxSub}
            </Typography>
            <Button
              component={Link}
              to="/catalog"
              variant="contained"
              color="primary"
              size="large"
              sx={{ mt: 3 }}
            >
              Shop pet products
            </Button>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={imageHero}
            alt="Peg, the pug who inspired this pet store"
            sx={{
              display: 'block',
              width: '100%',
              height: { xs: 280, sm: 360, md: 440 },
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
        </Grid>
      </Grid>
    </Box>
  )
}
