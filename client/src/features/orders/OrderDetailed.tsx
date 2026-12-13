import { Button, Grid, Stack } from '@mui/material'
import { BasketItem } from '../../app/models/basket'
import { Order } from '../../app/models/order'
import PageHeading from '../../app/components/PageHeading'
import BasketSummary from '../basket/BasketSummary'
import BasketTable from '../basket/BasketTable'

interface Props {
  order: Order
  setSelectedOrder: (id: number) => void
}

export default function OrderDetailed({ order, setSelectedOrder }: Props) {
  const subtotal =
    order.orderItems.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0,
    ) ?? 0
  return (
    <Stack spacing={3}>
      <PageHeading
        title={`Order #${order.id}`}
        subtitle={`Status: ${order.orderStatus}`}
        action={
        <Button
          onClick={() => setSelectedOrder(0)}
          variant="outlined"
        >
          Back to orders
        </Button>
        }
      />
      <BasketTable items={order.orderItems as BasketItem[]} isBasket={false} />
      <Grid container justifyContent="flex-end">
        <Grid item xs={12} sm={8} md={6}>
          <BasketSummary subtotal={subtotal} />
        </Grid>
      </Grid>
    </Stack>
  )
}
