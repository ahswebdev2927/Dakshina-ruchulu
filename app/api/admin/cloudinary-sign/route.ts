import { NextResponse } from 'next/server';
import { createCloudinarySignature, getCloudinaryConfig } from '@/lib/cloudinary';

export async function POST() {
  try {
    const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
    const timestamp = Math.floor(Date.now() / 1000);
    const folder = 'dakshina-ruchulu/products';

    const signature = createCloudinarySignature({ folder, timestamp }, apiSecret);

    return NextResponse.json({
      cloudName,
      apiKey,
      timestamp,
      folder,
      signature,
    });
  } catch (error) {
    console.error('Cloudinary sign error:', error);
    return NextResponse.json({ error: 'Failed to generate upload signature' }, { status: 500 });
  }
}
