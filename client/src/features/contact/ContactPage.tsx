import GitHubIcon from '@mui/icons-material/GitHub'
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'
import YouTubeIcon from '@mui/icons-material/YouTube'
import { Box, Card, CardActionArea, CardContent, Grid, Stack, Typography } from '@mui/material'
import PageHeading from '../../app/components/PageHeading'

const contactLinks = [
  {
    title: 'Personal website',
    description: 'Explore my portfolio, background, and projects.',
    url: 'https://web-developer-react.vercel.app',
    action: 'Visit my website',
    icon: <LanguageOutlinedIcon fontSize="large" />,
  },
  {
    title: 'LinkedIn',
    description: 'Connect with me and follow my professional experience.',
    url: 'https://www.linkedin.com/in/andré-balconi-738a9a111/',
    action: 'View my profile',
    icon: <LinkedInIcon fontSize="large" />,
  },
  {
    title: 'GitHub',
    description: 'Browse my repositories, code samples, and projects.',
    url: 'https://github.com/andrebalconi',
    action: 'Explore my repositories',
    icon: <GitHubIcon fontSize="large" />,
  },
  {
    title: 'YouTube',
    description: 'Visit my channel for videos and creative projects.',
    url: 'https://www.youtube.com/@dedejazz',
    action: 'Visit my channel',
    icon: <YouTubeIcon fontSize="large" />,
  },
]

export default function ContactPage() {
  return (
    <Stack spacing={3}>
      <PageHeading
        title="Let's connect"
        subtitle="Find me online, explore my work, or get in touch through my profiles."
      />
      <Grid container spacing={3}>
        {contactLinks.map((contact, index) => (
          <Grid item xs={12} sm={6} key={contact.title}>
            <Card
              className="product-card-enter"
              style={{ animationDelay: `${index * 90}ms` }}
              sx={{
                height: '100%',
                overflow: 'hidden',
                borderRadius: 3,
                transition: 'transform 220ms ease, box-shadow 220ms ease',
                '@media (hover: hover)': {
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 18px 36px rgba(23, 25, 35, 0.14)',
                  },
                  '&:hover .contact-card-icon': {
                    transform: 'scale(1.08)',
                    color: 'secondary.main',
                  },
                },
              }}
            >
              <CardActionArea
                component="a"
                href={contact.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${contact.action} (opens in a new tab)`}
                sx={{ height: '100%', textAlign: 'left' }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Stack direction="row" spacing={2.5} alignItems="center">
                    <Box
                      className="contact-card-icon"
                      sx={{
                        display: 'flex',
                        flexShrink: 0,
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        bgcolor: 'action.hover',
                        color: 'primary.main',
                        transition: 'transform 220ms ease, color 220ms ease',
                      }}
                    >
                      {contact.icon}
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="h5" sx={{ mb: 0.5, fontWeight: 700 }}>
                        {contact.title}
                      </Typography>
                      <Typography color="text.secondary">
                        {contact.description}
                      </Typography>
                    </Box>
                  </Stack>
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    spacing={1}
                    sx={{ mt: 3, color: 'secondary.main' }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {contact.action}
                    </Typography>
                    <OpenInNewOutlinedIcon fontSize="small" aria-hidden="true" />
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}
