import { Box, Button, Grid, Paper, Stack, Typography } from '@mui/material'
import { ShoppingBagOutlined } from '@mui/icons-material'
import { Link } from 'react-router-dom'
import PageHeading from '../../app/components/PageHeading'
import { useAppSelector } from '../../app/store/configureStore'
import BasketSummary from './BasketSummary'
import BasketTable from './BasketTable'

export default function BasketPage() {
  const { basket } = useAppSelector((state) => state.basket)

  return (
    <Stack spacing={3}>
      <PageHeading
        title="Your shopping basket"
        subtitle="Review your pet essentials before checkout."
        action={
          <Button
            component={Link}
            to="/catalog"
            variant="outlined"
          >
            Continue shopping
          </Button>
        }
      />
      {!basket || basket.items.length === 0 ? (
        <Paper
          sx={{
            p: { xs: 4, md: 8 },
            textAlign: 'center',
            border: 1,
            borderColor: 'divider',
          }}
        >
          <ShoppingBagOutlined sx={{ fontSize: 56, color: 'text.secondary' }} />
          <Typography variant="h5" sx={{ mt: 2, fontWeight: 700 }}>
            Your basket is empty
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
            Find something your pet will love.
          </Typography>
          <Button component={Link} to="/catalog" variant="contained">
            Browse products
          </Button>
        </Paper>
      ) : (
        <Grid
          container
          spacing={3}
          alignItems="flex-start"
          sx={{ width: '100%', mx: 0 }}
        >
          <Grid item xs={12} lg={8}>
            <BasketTable items={basket.items} />
          </Grid>
          <Grid item xs={12} lg={4}>
            <Stack spacing={2}>
              <BasketSummary />
              <Box>
                <Button
                  component={Link}
                  to="/checkout"
                  variant="contained"
                  size="large"
                  fullWidth
                >
                  Proceed to checkout
                </Button>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      )}
    </Stack>
  )
}
