import { Button, Container, Paper, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function ServerError () {
    return (
        <Container maxWidth="md">
          <Paper sx={{ p: { xs: 4, md: 8 }, border: 1, borderColor: 'divider' }}>
            <Stack spacing={2} alignItems="flex-start">
              <Typography component="h1" variant="h4" gutterBottom>
                Something went wrong
              </Typography>
              <Typography color="text.secondary">
                The request could not be completed. Please try again in a moment.
              </Typography>
              <Button component={Link} to="/catalog" variant="contained">
                Continue shopping
              </Button>
            </Stack>
          </Paper>
        </Container>
    )
}