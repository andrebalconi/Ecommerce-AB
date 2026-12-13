import { Grid } from '@mui/material'
import Typography from '@mui/material/Typography'
import { useAppSelector } from '../../app/store/configureStore'
import BasketSummary from '../basket/BasketSummary'
import BasketTable from '../basket/BasketTable'

export default function Review() {
  const {basket} = useAppSelector(state => state.basket)
  return (
    <>
      <Typography variant="h6" gutterBottom>
        Order summary
      </Typography>
      {basket &&
      <BasketTable items={basket.items} isBasket={false} />}
      <Grid container justifyContent="flex-end">
        <Grid item xs={12} sm={8} md={6}>
          <BasketSummary />
        </Grid>
      </Grid>
    </>
  )
}
