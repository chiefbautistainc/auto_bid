import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { calculatedSqFt, finishTier, fullName, email } = body;

    // Rate calculation logic
    const baseRate = finishTier === 'Premium' ? 3.50 : finishTier === 'Economy' ? 2.00 : 2.75;
    const estimatedTotal = Math.max(150, Math.round((calculatedSqFt || 100) * baseRate));
    const depositAmount = Math.round(estimatedTotal * 0.20);

    // In production, instantiate Stripe:
    // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
    // const paymentIntent = await stripe.paymentIntents.create({
    //   amount: depositAmount * 100, // cents
    //   currency: 'usd',
    //   receipt_email: email,
    //   metadata: { fullName, estimatedTotal: estimatedTotal.toString() }
    // });

    return NextResponse.json({
      success: true,
      estimatedTotal,
      depositAmount,
      clientSecret: 'mock_payment_intent_client_secret_12345',
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create payment intent' }, { status: 500 });
  }
}
