// src/lib/jaas.js
export async function createJaaSRoom({ roomNamePrefix, ...options }) {
  const response = await fetch('https://api.8x8.vc/v1/rooms', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.JAAS_JWT}`, // Must be set in .env and Vercel
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: `${roomNamePrefix}-${Date.now()}`,
      privacy: 'public',
      // Add any additional JaaS options here (e.g., properties)
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to create JaaS room: ${response.status} ${error}`);
  }

  return response.json();
}