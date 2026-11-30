// Keep cookie lifetime aligned with JWT_EXPIRES_IN in jwt.js (1 day)
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export const cookies = {
  getOptions: () => ({
    httpOnly: true,
    // Only require HTTPS cookies in production so localhost HTTP works
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: ONE_DAY_MS,
    path: '/',
  }),

  set: (res, name, value, options = {}) => {
    res.cookie(name, value, {
      ...cookies.getOptions(),
      ...options,
    });
  },

  clear: (res, name, options = {}) => {
    const cookieOptions = { ...cookies.getOptions() };

    // Do not pass maxAge when clearing a cookie
    delete cookieOptions.maxAge;

    res.clearCookie(name, {
      ...cookieOptions,
      ...options,
    });
  },

  get: (req, name) => {
    return req.cookies?.[name];
  },
};
