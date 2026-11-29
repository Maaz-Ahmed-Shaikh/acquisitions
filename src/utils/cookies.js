
export const cookies = {
  getOptions: () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000,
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
