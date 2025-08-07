# Stripe Payment Integration Setup

This project now includes complete Stripe payment integration with two payment methods:

## 1. Quick Pay (Default)

- Uses Stripe's hosted payment page
- Redirects to Stripe's payment form
- Simple and secure

## 2. Custom Payment Form

- Uses Stripe Elements for a customized payment experience
- Embedded payment form in your app
- More control over the UI/UX

## Setup Instructions

### 1. Environment Variables

Create a `.env` file in your project root and add your Stripe publishable key:

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
```

### 2. Get Your Stripe Keys

1. Sign up for a Stripe account at https://stripe.com
2. Go to the Stripe Dashboard
3. Navigate to Developers > API keys
4. Copy your publishable key (starts with `pk_test_` for test mode)

### 3. Backend API Requirements

Your backend API `/product-payment/create-payment` should return:

```json
{
  "client_secret": "pi_xxx_secret_xxx"
}
```

### 4. Payment Flow

1. User clicks "Pay Now" or "Custom Payment"
2. Frontend calls your API to create a payment intent
3. API returns a `client_secret`
4. Frontend uses the `client_secret` to complete the payment with Stripe
5. User is redirected to success page on completion

### 5. Testing

Use Stripe's test card numbers:

- **Success**: 4242 4242 4242 4242
- **Decline**: 4000 0000 0000 0002
- **Expiry**: Any future date
- **CVC**: Any 3 digits

## Files Modified/Created

- `src/hook/payment.hook.js` - Updated with Stripe integration
- `src/components/payment/StripePaymentForm.jsx` - New custom payment form
- `src/pages/Checkout.jsx` - Updated to support both payment methods

## Security Notes

- Never expose your Stripe secret key in frontend code
- Always use the publishable key in frontend
- The `client_secret` is safe to use in frontend as it's tied to a specific payment intent
