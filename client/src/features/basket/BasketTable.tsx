import { Remove, Add, Delete } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  Typography,
} from '@mui/material'
import { BasketItem } from '../../app/models/basket'
import { useAppSelector, useAppDispatch } from '../../app/store/configureStore'
import { currencyFormat } from '../../app/util/util'
import { removeBasketItemAsync, addBasketItemAsync } from './basketSlice'

interface Props {
    items: BasketItem[];
    isBasket?: boolean;
}

export default function BasketTable({items, isBasket = true}: Props) {
  const { status } = useAppSelector((state) => state.basket)
  const dispatch = useAppDispatch()
  return (
    <TableContainer
      component={Paper}
      sx={{ overflowX: 'auto', border: 1, borderColor: 'divider' }}
    >
      <Table sx={{ minWidth: { xs: 620, sm: 680 } }}>
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell align="center">Quantity</TableCell>
            <TableCell align="right">Subtotal</TableCell>
            {isBasket &&
            <TableCell align="right"></TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((item) => (
            <TableRow
              key={item.productId}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                <Box display="flex" alignItems="center">
                  <img
                    src={item.pictureUrl}
                    alt={item.name}
                    style={{
                      width: 56,
                      height: 56,
                      marginRight: 16,
                      objectFit: 'contain',
                      borderRadius: 12,
                      background: '#f5f6f8',
                    }}
                  />
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {item.name}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell align="right">
                {currencyFormat(item.price)}
              </TableCell>
              <TableCell align="center">
              {isBasket &&
                <LoadingButton
                  loading={
                    status === 'pedingRemoveItem' + item.productId + 'rem'
                  }
                  onClick={() =>
                    dispatch(
                      removeBasketItemAsync({
                        productId: item.productId,
                        quantity: 1,
                        name: 'rem',
                      }),
                    )
                  }
                  color="error"
                >
                  <Remove />
                </LoadingButton>}
                {item.quantity}
                {isBasket &&
                <LoadingButton
                  loading={status === 'pedingAddItem' + item.productId}
                  onClick={() =>
                    dispatch(addBasketItemAsync({ productId: item.productId }))
                  }
                  color="secondary"
                >
                  <Add />
                </LoadingButton>}
              </TableCell>
              <TableCell align="right">
                {currencyFormat(item.price * item.quantity)}
              </TableCell>
              {isBasket &&
              <TableCell align="right">
                <LoadingButton
                  loading={
                    status === 'pedingRemoveItem' + item.productId + 'del'
                  }
                  onClick={() =>
                    dispatch(
                      removeBasketItemAsync({
                        productId: item.productId,
                        quantity: item.quantity,
                        name: 'del',
                      }),
                    )
                  }
                  color="error"
                >
                  <Delete />
                </LoadingButton>
              </TableCell>}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
