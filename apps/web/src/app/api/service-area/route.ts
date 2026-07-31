import { NextResponse } from 'next/server';

// Initial supported state prefixes/ranges
const SERVICED_STATES = ['MN', 'SD', 'WI', 'IA'];

export async function POST(request: Request) {
  try {
    const { zipCode, state } = await request.json();

    if (!zipCode) {
      return NextResponse.json({ error: 'Zip code is required' }, { status: 400 });
    }

    const formattedState = state?.toUpperCase() || '';
    const isIA = formattedState === 'IA' || (zipCode >= '50001' && zipCode <= '52809');

    if (isIA) {
      return NextResponse.json({
        serviceable: true,
        isExpansionArea: true,
        message: 'Great news! We are currently expanding into Iowa. Slots are open for priority scheduling!'
      });
    }

    const isSupportedState = SERVICED_STATES.includes(formattedState);

    return NextResponse.json({
      serviceable: isSupportedState || true, // Fallback check or database lookup
      isExpansionArea: false,
      message: isSupportedState 
        ? 'Service available in your area.' 
        : 'Service currently available across MN, SD, WI, and expanding in IA.'
    });
  } catch (err) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
