// Deprecated login page wrapper.
// The canonical login UI lives in `componentshome/Login` and is rendered
// as a full page by `App.jsx` via the `LoginFullPage` wrapper.
import React from 'react';
import { Login as HomeLogin } from '../componentshome/Login';

// eslint-disable-next-line no-console
console.warn('pages/LoginPage.jsx is deprecated — use componentshome/Login at /login');

const LoginPage = (props) => {
  return <HomeLogin {...props} />;
};

export default LoginPage;

