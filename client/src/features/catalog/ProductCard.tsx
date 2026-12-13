import { LoadingButton } from '@mui/lab'
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Typography,
} from '@mui/material'
import { Link } from 'react-router-dom'
import { Product } from '../../app/models/product'
import { useAppDispatch, useAppSelector } from '../../app/store/configureStore'
import { currencyFormat } from '../../app/util/util'
import { addBasketItemAsync } from '../basket/basketSlice'

interface Props {
  product: Product
  animationDelay?: number
}

export default function ProductCard({ product, animationDelay = 0 }: Props) {
  const { status } = useAppSelector((state) => state.basket)
  const dispatch = useAppDispatch()

  return (
    <Card
      className="product-card-enter"
      style={{ animationDelay: `${animationDelay}ms` }}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        borderRadius: 3,
        transition: 'transform 220ms ease, box-shadow 220ms ease',
        '@media (hover: hover)': {
          '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: '0 18px 36px rgba(23, 25, 35, 0.14)',
          },
          '&:hover .product-card-image': {
            transform: 'scale(1.06)',
          },
        },
      }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden', bgcolor: 'grey.50' }}>
        <CardMedia
          component="img"
          alt={product.name}
          className="product-card-image"
          sx={{
            height: 220,
            objectFit: 'contain',
            p: 2,
            transition: 'transform 300ms ease',
          }}
          image={product.pictureUrl}
        />
        {product.type && (
          <Chip
            label={product.type}
            size="small"
            sx={{
              position: 'absolute',
              top: 14,
              left: 14,
              maxWidth: '75%',
              bgcolor: 'background.paper',
              fontWeight: 700,
            }}
          />
        )}
      </Box>
      <CardContent sx={{ flexGrow: 1, px: 2.5, pt: 2.5 }}>
        <Typography
          variant="h6"
          sx={{
            mb: 0.5,
            fontSize: '1rem',
            fontWeight: 700,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '2.8em',
          }}
        >
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {product.brand}
        </Typography>
        <Typography gutterBottom color="secondary.main" variant="h6" sx={{ mt: 1.5 }}>
            {currencyFormat(product.price)}
        </Typography>
      </CardContent>
      <Box sx={{ display: 'flex', gap: 1, px: 2.5, pb: 2.5 }}>
          <LoadingButton
            fullWidth
            loading={status === 'pendingAddItem' + product.id}
            onClick={() =>
              dispatch(addBasketItemAsync({ productId: product.id }))
            }
            size="medium"
            variant="contained"
            disabled={product.quantityInStock === 0}
          >
            {product.quantityInStock === 0 ? 'Sold out' : 'Add to cart'}
          </LoadingButton>
          <Button
            component={Link}
            to={`/catalog/${product.id}`}
            size="medium"
            variant="outlined"
            aria-label={`View ${product.name}`}
          >
            View
          </Button>
      </Box>
    </Card>
  )
}
