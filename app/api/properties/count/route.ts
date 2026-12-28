import { NextRequest, NextResponse } from 'next/server';
import { countMatchingProperties } from '@/lib/properties';
import { parseHomeSearchParams, RawSearchParams } from '@/lib/propertyParams';

export async function GET(request: NextRequest) {
  const raw: RawSearchParams = {};
  request.nextUrl.searchParams.forEach((value, key) => {
    raw[key] = value;
  });

  try {
    const filters = parseHomeSearchParams(raw);
    const count = await countMatchingProperties(filters);

    return NextResponse.json(
      { count },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (error) {
    console.error('Failed to count properties:', error);
    return NextResponse.json(
      { error: 'Unable to count matching properties' },
      { status: 500 }
    );
  }
}
