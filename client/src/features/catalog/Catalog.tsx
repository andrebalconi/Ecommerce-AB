import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Grid,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useEffect } from 'react'
import AppPagination from '../../app/components/AppPagination'
import CheckboxButtons from '../../app/components/CheckboxButtons'
import PageHeading from '../../app/components/PageHeading'
import RadioButtonGroup from '../../app/components/RadioButtonGroup'
import LoadingComponent from '../../app/layout/LoadingComponent'
import { useAppDispatch, useAppSelector } from '../../app/store/configureStore'
import {
  fetchFilters,
  fetchProductsAsync,
  productSelectors,
  setPageNumber,
  setProductParams,
} from './catalogSlice'
import ProductList from './ProductList'
import ProductSearch from './ProductSearch'

const sortOptions = [
  { value: 'name', label: 'Alphabetical' },
  { value: 'priceDesc', label: 'Price - High to Low' },
  { value: 'price', label: 'Price - Low to High' },
]

export default function Catalog() {
  const products = useAppSelector(productSelectors.selectAll)
  const {
    productsLoaded,
    filtersLoaded,
    brands,
    types,
    productParams,
    metaData,
  } = useAppSelector((state) => state.catalog)
  const dispatch = useAppDispatch()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  useEffect(() => {
    if (!productsLoaded) dispatch(fetchProductsAsync())
  }, [productsLoaded, dispatch])

  useEffect(() => {
    if (!filtersLoaded) dispatch(fetchFilters())
  }, [dispatch, filtersLoaded])

  if (!filtersLoaded) return <LoadingComponent message="Loading products..." />

  const filters = (
    <Stack spacing={2}>
      <Paper sx={{ p: 2 }}>
        <ProductSearch />
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>
          Sort by
        </Typography>
        <RadioButtonGroup
          selectedValue={productParams.orderBy}
          options={sortOptions}
          onChange={(e) =>
            dispatch(setProductParams({ orderBy: e.target.value }))
          }
        />
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>
          Brands
        </Typography>
        <CheckboxButtons
          items={brands}
          checked={productParams.brands!}
          onChange={(items: string[]) =>
            dispatch(setProductParams({ brands: items }))
          }
        />
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 700 }}>
          Categories
        </Typography>
        <CheckboxButtons
          items={types}
          checked={productParams.types!}
          onChange={(items: string[]) =>
            dispatch(setProductParams({ types: items }))
          }
        />
      </Paper>
    </Stack>
  )

  return (
    <Stack spacing={3}>
      <PageHeading
        title="Shop all products"
        subtitle="Find the right essentials for your pet."
      />
      {isMobile && (
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={{ fontWeight: 700 }}>Search and filters</Typography>
          </AccordionSummary>
          <AccordionDetails>{filters}</AccordionDetails>
        </Accordion>
      )}
      <Grid container spacing={3} sx={{ width: '100%', mx: 0 }}>
        {!isMobile && (
          <Grid item xs={12} md={3}>
            {filters}
          </Grid>
        )}
        <Grid item xs={12} md={isMobile ? 12 : 9}>
          <ProductList products={products} />
          {metaData && (
            <Paper sx={{ mt: 3, p: 2 }}>
              <AppPagination
                metaData={metaData}
                onPageChange={(page: number) =>
                  dispatch(setPageNumber({ pageNumber: page }))
                }
              />
            </Paper>
          )}
        </Grid>
      </Grid>
    </Stack>
  )
}
