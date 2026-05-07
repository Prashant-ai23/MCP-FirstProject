const apiBaseUrl = import.meta.env.VITE_API_URL || '';

async function request(path, body) {
  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        ok: false,
        message: data.message || 'Request failed.',
      };
    }

    return data;
  } catch {
    return {
      ok: false,
      message: 'Could not reach the API server. Make sure the backend is running.',
    };
  }
}

export function registerUser(user) {
  return request('/api/auth/register', user);
}

export function loginWithUsername(username, password) {
  return request('/api/auth/login', { username, password });
}

export function loginWithMobile(mobile) {
  return request('/api/auth/login/mobile', { mobile });
}

export function verifyOtp(mobile, otp) {
  return request('/api/auth/verify-otp', { mobile, otp });
}