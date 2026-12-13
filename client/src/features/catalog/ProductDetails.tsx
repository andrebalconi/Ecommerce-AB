import { LoadingButton } from '@mui/lab'
import {
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import { ArrowBack } from '@mui/icons-material'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import NotFound from '../../app/errors/NotFound'
import LoadingComponent from '../../app/layout/LoadingComponent'
import { useAppDispatch, useAppSelector } from '../../app/store/configureStore'
import { currencyFormat } from '../../app/util/util'
import {
  addBasketItemAsync,
  removeBasketItemAsync,
} from '../basket/basketSlice'
import { fetchProductAsync, productSelectors } from './catalogSlice'

export default function ProductDetails() {
  const { basket, status } = useAppSelector((state) => state.basket)
  const dispatch = useAppDispatch()
  const { id } = useParams<{ id: string }>()
  const product = useAppSelector((state) =>
    productSelectors.selectById(state, id!),
  )
  const { status: productStatus } = useAppSelector((state) => state.catalog)
  const [quantity, setQuantity] = useState(0)
  const item = basket?.items.find((i) => i.productId === product?.id)

  useEffect(() => {
    if (item) setQuantity(item.quantity)
    if (!product) dispatch(fetchProductAsync(parseInt(id!)))
  }, [id, item, dispatch, product])

  function handleInputChange(event: any) {
    if (event.target.value > 0) {
      setQuantity(parseInt(event.target.value))
    }
  }

  function handleUpdateCart() {
    if (!item || quantity > item.quantity) {
      const updatedQuantity = item ? quantity - item.quantity : quantity
      dispatch(
        addBasketItemAsync({
          productId: product?.id!,
          quantity: updatedQuantity,
        }),
      )
    } else {
      const updatedQuantity = item.quantity - quantity
      dispatch(
        removeBasketItemAsync({
          productId: product?.id!,
          quantity: updatedQuantity,
        }),
      )
    }
  }

  if (productStatus.includes('pending'))
    return <LoadingComponent message="Loading Product..." />
  if (!product) return <NotFound />

  return (
    <Stack spacing={3}>
      <Button
        component={Link}
        to="/catalog"
        startIcon={<ArrowBack />}
        sx={{ alignSelf: 'flex-start' }}
      >
        Back to shop
      </Button>
      <Grid
        container
        spacing={3}
        alignItems="flex-start"
        sx={{ width: '100%', mx: 0 }}
      >
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              overflow: 'hidden',
              p: { xs: 2, md: 4 },
              border: 1,
              borderColor: 'divider',
            }}
          >
            <Box
              component="img"
              src={product.pictureUrl}
              alt={product.name}
              sx={{
                display: 'block',
                width: '100%',
                height: { xs: 280, sm: 380, md: 460 },
                objectFit: 'contain',
              }}
            />
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: { xs: 2.5, md: 4 }, border: 1, borderColor: 'divider' }}>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                {product.type && <Chip label={product.type} size="small" />}
                <Chip label={product.brand} size="small" variant="outlined" />
              </Stack>
              <Typography component="h1" variant="h3">
                {product.name}
              </Typography>
              <Typography variant="h4" color="secondary.main">
                {currencyFormat(product.price)}
              </Typography>
              <Divider />
              <Typography color="text.secondary">
                {product.description}
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableBody>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
                      <TableCell>{product.type}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>Brand</TableCell>
                      <TableCell>{product.brand}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>In stock</TableCell>
                      <TableCell>{product.quantityInStock}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              <Grid container spacing={2} sx={{ width: '100%', mx: 0 }}>
                <Grid item xs={12} sm={5}>
                  <TextField
                    onChange={handleInputChange}
                    variant="outlined"
                    type="number"
                    label="Quantity in Cart"
                    fullWidth
                    value={quantity}
                    inputProps={{ min: 0 }}
                  />
                </Grid>
                <Grid item xs={12} sm={7}>
                  <LoadingButton
                    disabled={
                      item?.quantity === quantity ||
                      (!item && quantity === 0) ||
                      product.quantityInStock === 0
                    }
                    loading={status.includes('pending')}
                    onClick={handleUpdateCart}
                    sx={{ height: '56px' }}
                    size="large"
                    variant="contained"
                    fullWidth
                  >
                    {item ? 'Update quantity' : 'Add to basket'}
                  </LoadingButton>
                </Grid>
              </Grid>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  )
}
