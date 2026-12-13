import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import { Button, CardActions, Grid, Stack } from '@mui/material'
import aboutImage from '../../img/programmer.jpeg'
import PageHeading from '../../app/components/PageHeading'

export default function AboutPage() {
  return (
    <Stack spacing={3}>
      <PageHeading
        title="About André"
        subtitle="A little about the person behind this pet store project."
      />
      <Grid container spacing={4} sx={{ width: '100%', mx: 0 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ overflow: 'hidden' }}>
            <CardMedia
              component="img"
              image={aboutImage}
              alt="André Balconi"
              sx={{
                display: 'block',
                width: '100%',
                height: { xs: 340, md: 520 },
                objectFit: 'cover',
              }}
            />
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                André Balconi
              </Typography>
              <Typography color="text.secondary">
                Senior Software Engineer
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
              <Typography gutterBottom variant="h4" component="div">
                Software Engineer
              </Typography>
              <Typography variant="body2" color="text.secondary" component="p">
                Peg (this Pug on my lap) was the inspiration for this work, she
                keeps me company during the fun hours I spend studying and
                improving my knowledge, this project is just a demonstration for
                future partners and those interested in my work.
              </Typography>
              <Typography variant="body2" color="text.secondary" component="p">
                <strong>
                  Senior Software Engineer | Financial Systems | 20+ years of
                  experience
                </strong>
              </Typography>
              <Typography variant="body2" color="text.secondary" component="p">
                I'm André, a software engineer from Brazil with more than 20 years
                of experience building and supporting software for financial
                services. I've worked on banking, private pension, and enterprise
                platforms, from internal business tools to web applications and
                APIs.
              </Typography>
              <Typography variant="body2" color="text.secondary" component="p">
                I currently work at UBS, developing enterprise banking
                applications with international teams. My work includes .NET and
                C# development, REST APIs, production troubleshooting, and using
                AI tools for coding, analysis, testing, refactoring, and
                documentation.
              </Typography>
              <Typography variant="h6" component="h3">
                Career highlights
              </Typography>
              <Typography
                component="ul"
                variant="body2"
                color="text.secondary"
                sx={{ pl: 2.5, mt: 1 }}
              >
                <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                  <strong>Software Engineer · UBS · Dec 2024–Present:</strong>{' '}
                  Enterprise banking applications, APIs, integrations, and
                  production support.
                </Typography>
                <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                  <strong>
                    Senior System Analyst · Sinqia · Mar 2023–Dec 2024:
                  </strong>{' '}
                  Technical leadership for .NET and C# financial applications.
                </Typography>
                <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                  <strong>
                    Full Stack Developer · Mercer · May 2016–Jul 2022:
                  </strong>{' '}
                  Private pension management applications using .NET, Angular,
                  REST APIs, and SQL Server.
                </Typography>
                <Typography component="li" variant="body2">
                  <strong>
                    System Analyst · Itaú Bank · Jul 2006–Jan 2016:
                  </strong>{' '}
                  Banking automation and internal systems, including an
                  initiative that reduced monthly closing errors and delays by
                  approximately 80%.
                </Typography>
              </Typography>
              <Typography variant="h6" component="h3" sx={{ mt: 2 }}>
                Technical toolkit
              </Typography>
              <Typography variant="body2" color="text.secondary" component="p">
                C# / .NET, ASP.NET MVC, REST APIs, Angular, React, JavaScript, SQL
                Server, Git / TFS, Agile / Scrum, and AI-assisted engineering.
              </Typography>
              <Typography variant="body2" color="text.secondary" component="p">
                I value maintainable software, practical problem-solving, and
                close collaboration with the people who use and support the
                systems we build. I'm open to opportunities in Europe and to
                growing with modern architectures and distributed systems.
              </Typography>
              <Typography variant="body2" color="text.secondary" component="p">
                Portuguese is my native language, and I have professional working
                proficiency in English. I also have training in ASP.NET, React,
                SQL Server, Agile / Scrum, and project management.
              </Typography>
            </CardContent>
            <CardActions sx={{ px: { xs: 2.5, md: 4 }, pb: 2 }}>
              <Button
                size="small"
                color="primary"
                href="https://web-developer-react.vercel.app/about"
                target="_blank"
                rel="noreferrer"
              >
                Personal website
              </Button>
            </CardActions>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  )
}
