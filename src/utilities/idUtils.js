export const encodeId = (id) => {
  return btoa(id.toString()).replace(/[+/=]/g, (match) => {
    switch (match) {
      case '+': return '-';
      case '/': return '_';
      case '=': return '';
      default: return match;
    }
  });
};

export const decodeId = (hashedId) => {
  try {
    // Add padding if needed
    let base64 = hashedId.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    return atob(base64);
  } catch (error) {
    console.error('Failed to decode ID:', error);
    return null;
  }
};