# Stripe Billing System Setup Guide

This guide will help you configure the production-ready Stripe billing system for Interview Hub.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Stripe Dashboard Setup](#stripe-dashboard-setup)
3. [Environment Variables](#environment-variables)
4. [Product & Price Configuration](#product--price-configuration)
5. [Webhook Configuration](#webhook-configuration)
6. [Testing](#testing)
7. [Going Live](#going-live)

---

## Prerequisites

- Stripe account (sign up at https://stripe.com)
- Project deployed to production or accessible via public URL for webhooks
- Access to your `.env.local` file

---

## Stripe Dashboard Setup

### 1. Create Stripe Account

1. Go to https://stripe.com and create an account
2. Complete business verification (required for live mode)
3. Navigate to the Dashboard

### 2. Enable Customer Portal

1. Go to **Settings** → **Billing** → **Customer Portal**
2. Click **Activate test link** (for test mode) or **Activate** (for live mode)
3. Configure portal settings:
   - ✅ Allow customers to update payment methods
   - ✅ Allow customers to cancel subscriptions
   - ✅ Show subscription history
   - ✅ Invoice history

---

## Environment Variables

Add the following variables to your `.env.local` file:

```bash
# ============================================
# STRIPE CONFIGURATION
# ============================================

# Stripe API Keys (Get from: https://dashboard.stripe.com/test/apikeys)
STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY_HERE
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_PUBLISHABLE_KEY_HERE

# Stripe Webhook Secret (Get after creating webhook endpoint)
STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET_HERE

# ============================================
# STRIPE PRICE IDs
# ============================================
# You will get these after creating products (see section below)

# Subscription Price IDs
STRIPE_PRICE_ID_BASIC=price_XXXXXXXXXXXXX
STRIPE_PRICE_ID_PRO=price_XXXXXXXXXXXXX

# Credit Pack Price IDs
STRIPE_PRICE_ID_PACK_25=price_XXXXXXXXXXXXX
STRIPE_PRICE_ID_PACK_60=price_XXXXXXXXXXXXX
STRIPE_PRICE_ID_PACK_150=price_XXXXXXXXXXXXX

# ============================================
# APP CONFIGURATION (Optional)
# ============================================
NEXT_PUBLIC_APP_URL=https://yourdomain.com  # Your production URL
```

### Where to Find Stripe Keys

1. **API Keys**: Dashboard → Developers → API keys
   - Use **Test mode** keys for development
   - Use **Live mode** keys for production

2. **Webhook Secret**: Dashboard → Developers → Webhooks → [Your endpoint] → Signing secret

---

## Product & Price Configuration

### Step 1: Create Subscription Products

#### Basic Subscription ($9/month)

1. Go to **Products** → **Add product**
2. Configure:
   - **Name**: `Basic Subscription`
   - **Description**: `50 credits per month for active job seekers`
   - **Pricing model**: `Recurring`
   - **Price**: `$9.00 USD`
   - **Billing period**: `Monthly`
3. Click **Save product**
4. **Copy the Price ID** (starts with `price_`) and add to `.env.local` as `STRIPE_PRICE_ID_BASIC`

#### Pro Subscription ($29/month)

1. Go to **Products** → **Add product**
2. Configure:
   - **Name**: `Pro Subscription`
   - **Description**: `200 credits per month for professionals`
   - **Pricing model**: `Recurring`
   - **Price**: `$29.00 USD`
   - **Billing period**: `Monthly`
3. Click **Save product**
4. **Copy the Price ID** and add to `.env.local` as `STRIPE_PRICE_ID_PRO`

### Step 2: Create One-Time Credit Packs

#### 25 Credits Pack ($5)

1. Go to **Products** → **Add product**
2. Configure:
   - **Name**: `25 Credits`
   - **Description**: `One-time purchase of 25 credits (never expire)`
   - **Pricing model**: `One-time`
   - **Price**: `$5.00 USD`
3. Click **Save product**
4. **Copy the Price ID** and add to `.env.local` as `STRIPE_PRICE_ID_PACK_25`

#### 60 Credits Pack ($10)

1. Go to **Products** → **Add product**
2. Configure:
   - **Name**: `60 Credits`
   - **Description**: `One-time purchase of 60 credits (20% bonus)`
   - **Pricing model**: `One-time`
   - **Price**: `$10.00 USD`
3. Click **Save product**
4. **Copy the Price ID** and add to `.env.local` as `STRIPE_PRICE_ID_PACK_60`

#### 150 Credits Pack ($20)

1. Go to **Products** → **Add product**
2. Configure:
   - **Name**: `150 Credits`
   - **Description**: `One-time purchase of 150 credits (50% bonus)`
   - **Pricing model**: `One-time`
   - **Price**: `$20.00 USD`
3. Click **Save product**
4. **Copy the Price ID** and add to `.env.local` as `STRIPE_PRICE_ID_PACK_150`

---

## Webhook Configuration

Webhooks are critical for the billing system to work correctly. Stripe will send events to your server when payments complete, subscriptions renew, etc.

### Step 1: Create Webhook Endpoint

1. Go to **Developers** → **Webhooks** → **Add endpoint**
2. Configure:
   - **Endpoint URL**: `https://yourdomain.com/api/stripe/webhook`
     - For development with local testing: Use Stripe CLI (see below)
   - **Description**: `Interview Hub Billing Events`
3. Click **Select events**

### Step 2: Select Events to Listen

Select the following events:

- ✅ `checkout.session.completed` - When payment is successful
- ✅ `invoice.paid` - When subscription renews
- ✅ `customer.subscription.updated` - When subscription changes
- ✅ `customer.subscription.deleted` - When subscription is canceled
- ✅ `payment_intent.succeeded` - When payment completes
- ✅ `payment_intent.payment_failed` - When payment fails

### Step 3: Get Webhook Secret

1. After creating the endpoint, click on it
2. Click **Reveal** under "Signing secret"
3. Copy the secret (starts with `whsec_`)
4. Add to `.env.local` as `STRIPE_WEBHOOK_SECRET`

### Local Development with Stripe CLI

For testing webhooks locally:

```bash
# Install Stripe CLI
# macOS
brew install stripe/stripe-cli/stripe

# Login to Stripe
stripe login

# Forward webhooks to your local server
stripe listen --forward-to localhost:3000/api/stripe/webhook

# This will give you a webhook signing secret starting with whsec_
# Add this to your .env.local as STRIPE_WEBHOOK_SECRET
```

---

## Testing

### Test Mode Setup

1. Ensure you're using **Test mode** keys in `.env.local`
2. Use Stripe's test card numbers for payments:
   - **Success**: `4242 4242 4242 4242`
   - **Decline**: `4000 0000 0000 0002`
   - **Requires 3D Secure**: `4000 0025 0000 3155`
   - Use any future expiry date (e.g., `12/34`)
   - Use any 3-digit CVC (e.g., `123`)

### Testing Checklist

- [ ] Free tier user gets 5 credits on signup
- [ ] Can purchase Basic subscription ($9) → 50 credits granted
- [ ] Can purchase Pro subscription ($29) → 200 credits granted
- [ ] Can purchase credit pack → credits added correctly
- [ ] Job Prep generation (5 credits) deducts properly
- [ ] Tailored Resume generation (3 credits) deducts properly
- [ ] Insufficient credits shows error message
- [ ] Customer Portal opens and allows subscription management
- [ ] Subscription cancellation resets credits to free tier
- [ ] Monthly subscription renewal grants credits again
- [ ] Transaction history shows all credit changes
- [ ] Admin users can use features without deduction (but usage is logged)

### Test Subscription Renewal

```bash
# Using Stripe CLI, trigger a test subscription renewal
stripe trigger invoice.paid
```

### Test Subscription Cancellation

```bash
# Trigger subscription cancellation
stripe trigger customer.subscription.deleted
```

---

## Going Live

### Step 1: Switch to Live Mode

1. Complete Stripe account verification
2. In Stripe Dashboard, toggle to **Live mode** (top right)
3. Get your **Live API keys**:
   - Dashboard → Developers → API keys
   - Copy `sk_live_...` and `pk_live_...`

### Step 2: Update Environment Variables

Replace test keys with live keys in production `.env`:

```bash
STRIPE_SECRET_KEY=sk_live_YOUR_LIVE_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_YOUR_LIVE_PUBLISHABLE_KEY
```

### Step 3: Create Live Products

Repeat the Product & Price configuration steps in **Live mode**:

- Create all 5 products (2 subscriptions + 3 credit packs)
- Update `.env` with **live Price IDs**

### Step 4: Create Live Webhook

1. In **Live mode**, go to Webhooks → Add endpoint
2. Use your production URL: `https://yourdomain.com/api/stripe/webhook`
3. Select the same events as test mode
4. Update `STRIPE_WEBHOOK_SECRET` with the live webhook secret

### Step 5: Enable Customer Portal (Live)

1. Go to Settings → Billing → Customer Portal
2. Click **Activate** for live mode
3. Configure the same settings as test mode

---

## Credit System Overview

### Credit Costs

| Feature | Credits Required |
|---------|-----------------|
| **Job Prep Generation** | 5 credits |
| **Tailored Resume** | 3 credits |

### Subscription Tiers

| Tier | Monthly Cost | Credits/Month | Notes |
|------|-------------|---------------|-------|
| **Free** | $0 | 5 | Default for all users |
| **Basic** | $9 | 50 | ~10 job preps per month |
| **Pro** | $29 | 200 | ~40 job preps per month |

### Credit Packs (One-Time Purchase)

| Pack | Price | Credits | Bonus |
|------|-------|---------|-------|
| **Small** | $5 | 25 | - |
| **Medium** | $10 | 60 | 20% bonus |
| **Large** | $20 | 150 | 50% bonus |

### Credit Behavior

- **Subscription Credits**: Reset monthly on renewal date
- **Purchased Credits**: Never expire
- **Deduction Order**: Purchased credits used first, then subscription credits
- **Admin Users**: Unlimited credits (usage tracked but not deducted)

---

## Architecture Overview

### Database Models

- **User Model**: Extended with billing fields (credits, stripeCustomerId, subscriptionTier, etc.)
- **CreditTransaction**: Logs every credit change for audit trail
- **Subscription**: Caches Stripe subscription data

### API Routes

- `POST /api/stripe/checkout` - Create checkout session
- `POST /api/stripe/webhook` - Handle Stripe events (CRITICAL)
- `POST /api/stripe/portal` - Customer portal session

### Credit Management

- All credit operations use **MongoDB transactions** for atomicity
- Idempotency handled via `stripePaymentIntentId` to prevent duplicate processing
- Webhook signature verification prevents unauthorized credit grants

---

## Security Best Practices

✅ **Implemented:**

- Webhook signature verification
- Server-side only payment status checks
- Idempotent transaction processing
- MongoDB transactions for atomic credit changes
- User authentication required for all billing operations
- Input validation with Zod schemas

⚠️ **Important:**

- Never trust client-side payment status
- Always verify webhooks with `stripe.webhooks.constructEvent()`
- Never expose `STRIPE_SECRET_KEY` to frontend
- Keep `STRIPE_WEBHOOK_SECRET` secure

---

## Troubleshooting

### Webhook Not Firing

1. Check webhook endpoint is accessible publicly
2. Verify `STRIPE_WEBHOOK_SECRET` is correct
3. Check webhook event selection in Stripe Dashboard
4. Use Stripe CLI for local testing: `stripe listen --forward-to localhost:3000/api/stripe/webhook`

### Credits Not Added After Payment

1. Check webhook logs in Stripe Dashboard → Developers → Webhooks → [Your endpoint]
2. Look for errors in webhook handler (`/api/stripe/webhook`)
3. Verify `userId` exists in webhook metadata
4. Check MongoDB transactions aren't failing

### Subscription Not Renewing

1. Ensure `invoice.paid` event is selected in webhook
2. Check if subscription is in `active` status
3. Verify payment method is valid

### Customer Portal Not Working

1. Activate Customer Portal in Stripe Dashboard (Settings → Billing)
2. Ensure user has `stripeCustomerId` in database
3. Check API route `/api/stripe/portal` is working

---

## Support

### Stripe Resources

- **Dashboard**: https://dashboard.stripe.com
- **Documentation**: https://stripe.com/docs
- **Testing**: https://stripe.com/docs/testing
- **Webhooks Guide**: https://stripe.com/docs/webhooks

### Getting Help

- Stripe Support (Dashboard → Help)
- Stripe Discord Community
- Check webhook logs for errors
- Review server logs for credit transaction issues

---

## Summary

You've successfully configured a production-ready Stripe billing system with:

✅ Subscription tiers (Free, Basic, Pro)
✅ One-time credit packs
✅ Secure webhook processing
✅ Atomic credit transactions
✅ Transaction history and audit trail
✅ Customer self-service portal
✅ Admin bypass with usage tracking

Your billing system is now ready to handle real payments and credit management!
