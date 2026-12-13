import { debounce, TextField } from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/store/configureStore'
import { setProductParams } from './catalogSlice'

export default function ProductSearch() {
  const { productParams } = useAppSelector((state) => state.catalog)
  const [searchTerm, setSearchTerm] = useState(productParams.searchTerm ?? '')
  const dispatch = useAppDispatch()

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        dispatch(setProductParams({ searchTerm: value }))
      }, 500),
    [dispatch],
  )

  useEffect(() => {
    setSearchTerm(productParams.searchTerm ?? '')
  }, [productParams.searchTerm])

  useEffect(() => () => debouncedSearch.clear(), [debouncedSearch])

  return (
    <TextField
      label="Search products"
      variant="outlined"
      fullWidth
      value={searchTerm || ''}
      onChange={(event) => {
        setSearchTerm(event.target.value)
        debouncedSearch(event.target.value)
      }}
    />
  )
}
