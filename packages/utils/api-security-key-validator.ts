import { NextRequest } from 'next/server';

export const apiSecurityKeyValidator = (request: NextRequest) => {
  const apiKey = request.headers.get('x-api-key');

  if (apiKey !== process.env.API_SECURITY_KEY) {
    return false;
  }

  return true;
};
