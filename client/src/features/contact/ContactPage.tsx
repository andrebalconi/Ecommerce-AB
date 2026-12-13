import { Button, ButtonGroup, Card, CardContent, Stack, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/store/configureStore'
import PageHeading from '../../app/components/PageHeading'
import { decrement, increment } from './counterSlice';

export default function ContactPage() {
  const dispatch = useAppDispatch();
  const { data, title } = useAppSelector(state => state.counter);
  return (
    <Stack spacing={3}>
      <PageHeading
        title="Contact"
        subtitle="We'd love to hear from you."
      />
      <Card>
        <CardContent sx={{ p: { xs: 3, md: 5 } }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
            The data is: {data}
          </Typography>
          <ButtonGroup sx={{ flexWrap: 'wrap', gap: 1 }}>
            <Button onClick={() => dispatch(decrement(1))} variant="outlined" color="error">
              Decrement
            </Button>
            <Button onClick={() => dispatch(increment(1))} variant="contained" color="primary">
              Increment
            </Button>
            <Button onClick={() => dispatch(increment(5))} variant="contained" color="secondary">
              Increment by 5
            </Button>
          </ButtonGroup>
        </CardContent>
      </Card>
    </Stack>
  )
}
