
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Generate a simple frame image
  const html = `
    <div style="
      width: 600px;
      height: 400px;
      background: linear-gradient(135deg, #e0f2fe, #0ea5e9);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      color: #1e293b;
      position: relative;
    ">
      <div style="font-size: 72px; margin-bottom: 16px;">💧</div>
      <h1 style="font-size: 48px; font-weight: bold; margin: 0 0 16px 0;">HydroStreak</h1>
      <p style="font-size: 24px; margin: 0; text-align: center;">Build your hydration habit<br>one drop at a time</p>
      <div style="position: absolute; bottom: 20px; font-size: 18px; opacity: 0.8;">
        Start your journey today!
      </div>
    </div>
  `;

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}
