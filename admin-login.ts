import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Allow only POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { password } = req.body;

  // Use environment variable ONLY. No hardcoded fallback.
  // On Vercel: Set ADMIN_KEY in Project Settings -> Environment Variables
  // Locally: Set ADMIN_KEY in .env.local
  const ADMIN_KEY = process.env.ADMIN_KEY;

  if (!ADMIN_KEY) {
    console.error('SERVER ERROR: ADMIN_KEY is not defined in environment variables.');
    return res.status(500).json({
      success: false,
      error: 'Server configuration error'
    });
  }

  if (password === ADMIN_KEY) {
    return res.status(200).json({
      success: true,
      message: 'Authentication successful'
    });
  } else {
    // Add a small delay to deter timing attacks (optional but good practice)
    setTimeout(() => {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }, 500);
  }
}