import { Box, Typography } from '@mui/material'
import { ReactNode } from 'react'

interface Props {
  title: string
  subtitle?: string
  action?: ReactNode
  component?: 'h1' | 'h2'
  id?: string
}

export default function PageHeading({
  title,
  subtitle,
  action,
  component = 'h1',
  id,
}: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: { xs: 'flex-start', sm: 'flex-end' },
        justifyContent: 'space-between',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2,
        mb: { xs: 3, md: 4 },
      }}
    >
      <Box>
        <Typography id={id} component={component} variant="h3" gutterBottom sx={{ mb: 0.5 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>
      {action}
    </Box>
  )
}
