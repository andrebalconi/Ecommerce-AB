import {
  Box,
  Button,
  Paper,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { FieldValues, FormProvider, useForm } from 'react-hook-form'
import AddressForm from './AddressForm'
import PaymentForm from './PaymentForm'
import Review from './Review'
import { yupResolver } from '@hookform/resolvers/yup'
import { validationSchema } from './checkoutValidation'
import agent from '../../app/api/agent'
import { useAppDispatch } from '../../app/store/configureStore'
import { clearBasket } from '../basket/basketSlice'
import { LoadingButton } from '@mui/lab'
import PageHeading from '../../app/components/PageHeading'

const steps = ['Shipping address', 'Review your order', 'Payment details']

function getStepContent(step: number) {
  switch (step) {
    case 0:
      return <AddressForm />
    case 1:
      return <Review />
    case 2:
      return <PaymentForm />
    default:
      throw new Error('Unknown step')
  }
}

export default function CheckoutPage() {
  const [activeStep, setActiveStep] = useState(0)
  const [orderNumber, setOrderNumber] = useState(0)
  const [loading, setLoading] = useState(false)
  const dispatch = useAppDispatch()

  const currentValidationSchema = validationSchema[activeStep]

  const methods = useForm({
    mode: 'all',
    resolver: yupResolver(currentValidationSchema),
  })

  useEffect(() => {
    agent.Account.fetchAddress()
      .then(response => {
        if (response) {
          methods.reset({...methods.getValues(), ...response, saveAddess: false})
        }
      })
  },[methods])

  const handleNext = async (data: FieldValues) => {
    const { nameOnCard, saveAddress, ...shippingAddress } = data
    if (activeStep === steps.length - 1) {
      setLoading(true)
      try {
        const orderNumber = await agent.Orders.create({
          saveAddress,
          shippingAddress,
        })
        setOrderNumber(orderNumber)
        setActiveStep(activeStep + 1)
        dispatch(clearBasket())
        setLoading(false)
      } catch (error) {
        console.log(error)
        setLoading(false)
      }
    } else {
      setActiveStep(activeStep + 1)
    }
  }

  const handleBack = () => {
    setActiveStep(activeStep - 1)
  }

  return (
    <FormProvider {...methods}>
      <Box>
        <PageHeading
          title="Secure checkout"
          subtitle="A few more steps and your pet's order will be on its way."
        />
        <Paper
          variant="outlined"
          sx={{ p: { xs: 2, sm: 3, md: 4 }, borderColor: 'divider' }}
        >
        <Stepper activeStep={activeStep} sx={{ pt: 1, pb: 5 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        <>
          {activeStep === steps.length ? (
            <>
              <Typography variant="h5" gutterBottom>
                Thank you for your order.
              </Typography>
              <Typography variant="subtitle1">
                Your order number is #{orderNumber}. We have not emailed your order
                confirmation, and will not send you an update when your order has
                shipped as this is a prototype store!
              </Typography>
            </>
          ) : (
            <form onSubmit={methods.handleSubmit(handleNext)}>
              {getStepContent(activeStep)}
              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                {activeStep !== 0 && (
                  <Button onClick={handleBack} sx={{ mt: 3, ml: 1 }}>
                    Back
                  </Button>
                )}
                <LoadingButton
                  loading={loading}
                  disabled={!methods.formState.isValid}
                  variant="contained"
                  type="submit"
                  sx={{ mt: 3, ml: 1 }}
                >
                  {activeStep === steps.length - 1 ? 'Place order' : 'Next'}
                </LoadingButton>
              </Box>
            </form>
          )}
        </>
        </Paper>
      </Box>
    </FormProvider>
  )
}
