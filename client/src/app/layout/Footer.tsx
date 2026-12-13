import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 6,
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          py: 3,
          display: 'flex',
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
        }}
      >
        <Stack spacing={0.5}>
          <Typography sx={{ fontWeight: 800 }}>E-commerce Peg</Typography>
          <Typography variant="body2" color="text.secondary">
            Thoughtful essentials for happy pets.
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          <Button component={Link} to="/catalog" color="inherit" size="small">
            Shop
          </Button>
          <Button component={Link} to="/about" color="inherit" size="small">
            About
          </Button>
          <Button component={Link} to="/contact" color="inherit" size="small">
            Contact
          </Button>
        </Stack>
      </Container>
    </Box>
  )
}
