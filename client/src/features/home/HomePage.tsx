import { useCallback, useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Chip,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import agent from '../../app/api/agent'
import PageHeading from '../../app/components/PageHeading'
import Hero from '../../app/components/Hero'
import { Product } from '../../app/models/product'
import { useAppDispatch } from '../../app/store/configureStore'
import HeroImage from '../../img/home.jpeg'
import { setProductParams } from '../catalog/catalogSlice'
import ProductCard from '../catalog/ProductCard'

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const loadProducts = useCallback(async () => {
    setLoading(true)
    setLoadError(false)
    try {
      const params = new URLSearchParams({
        pageNumber: '1',
        pageSize: '4',
        orderBy: 'name',
      })
      const response: { items: Product[] } = await agent.Catalog.list(params)
      setProducts(response.items)
    } catch {
      setLoadError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadProducts()
  }, [loadProducts])

  const productTypes = Array.from(
    new Set(products.map((product) => product.type).filter(Boolean)),
  ) as string[]

  return (
    <Stack spacing={{ xs: 5, md: 8 }}>
      <Hero
        Title="E-commerce"
        destakTitle="Peg"
        subTitle="Thoughtful essentials for happy pets."
        imageHero={HeroImage}
        boxTitle="Made for your best friend"
        boxSub="Life is better with pets."
        boxText="Discover comfortable, practical favorites for every wag, purr, and cuddle."
      />

      <Box component="section" aria-labelledby="featured-products-title">
        <PageHeading
          component="h2"
          id="featured-products-title"
          title="Shop pet favorites"
          subtitle="Explore products available in our catalog."
          action={
            <Button component={Link} to="/catalog" variant="outlined">
              View all products
            </Button>
          }
        />

        {productTypes.length > 0 && (
          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            sx={{ mb: 3, columnGap: 1, rowGap: 1 }}
          >
            {productTypes.map((type) => (
              <Chip
                key={type}
                label={type}
                clickable
                onClick={() => {
                  dispatch(
                    setProductParams({
                      searchTerm: undefined,
                      brands: [],
                      types: [type],
                    }),
                  )
                  navigate('/catalog')
                }}
                sx={{
                  px: 0.5,
                  bgcolor: 'background.paper',
                  border: 1,
                  borderColor: 'divider',
                  '&:hover': { borderColor: 'secondary.main' },
                }}
              />
            ))}
          </Stack>
        )}

        {loadError && (
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" onClick={() => void loadProducts()}>
                Try again
              </Button>
            }
            sx={{ mb: 3 }}
          >
            We could not load featured products.
          </Alert>
        )}

        {loading ? (
          <Grid container spacing={3} sx={{ width: '100%', mx: 0 }}>
            {Array.from({ length: 4 }).map((_, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Skeleton variant="rounded" height={330} />
              </Grid>
            ))}
          </Grid>
        ) : products.length > 0 ? (
          <Grid container spacing={3} sx={{ width: '100%', mx: 0 }}>
            {products.map((product, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <ProductCard product={product} animationDelay={index * 80} />
              </Grid>
            ))}
          </Grid>
        ) : (
          !loadError && (
            <Typography color="text.secondary">
              No products are available right now.
            </Typography>
          )
        )}
      </Box>
    </Stack>
  )
}
