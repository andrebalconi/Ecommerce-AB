import { Box, Button, Container, Paper, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <Container maxWidth="md">
      <Paper
        sx={{
          p: { xs: 4, md: 8 },
          textAlign: 'center',
          border: 1,
          borderColor: 'divider',
        }}
      >
        <Stack spacing={2} alignItems="center">
          <Box
            aria-hidden="true"
            sx={{
              color: 'secondary.main',
              fontSize: { xs: 64, md: 88 },
              fontWeight: 800,
              lineHeight: 1,
            }}
          >
            404
          </Box>
          <Typography component="h1" variant="h4">
            We couldn't find that page
          </Typography>
          <Typography color="text.secondary">
            The page may have moved or the address may be incorrect.
          </Typography>
          <Button
            component={Link}
            to="/catalog"
            variant="contained"
            sx={{ mt: 1 }}
          >
            Back to the shop
          </Button>
        </Stack>
      </Paper>
    </Container>
  )
}

export default NotFound