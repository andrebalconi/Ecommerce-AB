import {
  Menu as MenuIcon,
  Pets as PetsIcon,
  Search as SearchIcon,
  ShoppingCart,
} from '@mui/icons-material'
import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  Switch,
  Toolbar,
  TextField,
  Typography,
} from '@mui/material'
import { FormEvent, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAppSelector } from '../store/configureStore'
import { useAppDispatch } from '../store/configureStore'
import SignedInMenu from './SignedInMenu'
import { setProductParams } from '../../features/catalog/catalogSlice'
import { signOut } from '../../features/account/accountSlice'
import { clearBasket } from '../../features/basket/basketSlice'

interface Props {
  darkMode: boolean
  handleThemeChange: () => void
}

const navLinks = [
  { title: 'Shop', path: '/catalog' },
  { title: 'About', path: '/about' },
  { title: 'Contact', path: '/contact' },
]

export default function Header({ darkMode, handleThemeChange }: Props) {
  const { basket } = useAppSelector((state) => state.basket)
  const { user } = useAppSelector((state) => state.account)
  const itemCount = basket?.items.reduce((sum, item) => sum + item.quantity, 0)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const open = Boolean(anchorEl)

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    dispatch(setProductParams({ searchTerm: searchTerm.trim() }))
    navigate('/catalog')
  }

  return (
    <AppBar
      position="sticky"
      color="inherit"
      sx={{
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        borderBottom: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        color: 'text.primary',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{ minHeight: { xs: 68, md: 78 }, gap: { xs: 0.5, md: 2 } }}
        >
          <Box
            component={NavLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              minWidth: 'fit-content',
              color: 'text.primary',
              textDecoration: 'none',
            }}
          >
            <PetsIcon color="secondary" />
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              E-commerce Peg
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={handleSearch}
            sx={{ flex: 1, maxWidth: 360, mx: 'auto', display: { xs: 'none', md: 'block' } }}
          >
            <TextField
              fullWidth
              size="small"
              placeholder="Search pet products"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              inputProps={{ 'aria-label': 'Search pet products' }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton type="submit" edge="end" aria-label="Search">
                      <SearchIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {navLinks.map(({ title, path }) => (
              <Button
                component={NavLink}
                to={path}
                key={path}
                color="inherit"
                sx={{
                  '&.active': { color: 'secondary.main' },
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                {title}
              </Button>
            ))}
            {user ? (
              <SignedInMenu />
            ) : (
              <>
                <Button component={Link} to="/login" color="inherit">
                  Sign in
                </Button>
                <Button component={Link} to="/register" color="inherit">
                  Register
                </Button>
              </>
            )}
          </Box>

          <IconButton
            component={Link}
            to="/basket"
            aria-label="Open shopping basket"
            sx={{ color: 'text.primary' }}
          >
            <Badge badgeContent={itemCount} color="secondary">
              <ShoppingCart />
            </Badge>
          </IconButton>
          <Switch
            checked={darkMode}
            onChange={handleThemeChange}
            inputProps={{ 'aria-label': 'Toggle dark mode' }}
            size="small"
          />

          <Box sx={{ display: { xs: 'block', md: 'none' } }}>
            <IconButton
              aria-label="Open navigation menu"
              aria-controls={open ? 'store-navigation-menu' : undefined}
              aria-expanded={open ? 'true' : undefined}
              onClick={(event) => setAnchorEl(event.currentTarget)}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="store-navigation-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={() => setAnchorEl(null)}
            >
              {navLinks.map(({ title, path }) => (
                <MenuItem
                  component={Link}
                  to={path}
                  key={path}
                  onClick={() => setAnchorEl(null)}
                >
                  {title}
                </MenuItem>
              ))}
              {user && (
                <MenuItem component={Link} to="/orders" onClick={() => setAnchorEl(null)}>
                  My orders
                </MenuItem>
              )}
              {user ? (
                <MenuItem
                  onClick={() => {
                    dispatch(signOut())
                    dispatch(clearBasket())
                    setAnchorEl(null)
                  }}
                >
                  Sign out
                </MenuItem>
              ) : (
                <MenuItem component={Link} to="/login" onClick={() => setAnchorEl(null)}>
                  Sign in
                </MenuItem>
              )}
              {!user && (
                <MenuItem
                  component={Link}
                  to="/register"
                  onClick={() => setAnchorEl(null)}
                >
                  Create account
                </MenuItem>
              )}
            </Menu>
          </Box>
        </Toolbar>
        <Box
          component="form"
          onSubmit={handleSearch}
          sx={{ display: { xs: 'block', md: 'none' }, pb: 1.5 }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Search pet products"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            inputProps={{ 'aria-label': 'Search pet products' }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton type="submit" edge="end" aria-label="Search">
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Container>
    </AppBar>
  )
}
