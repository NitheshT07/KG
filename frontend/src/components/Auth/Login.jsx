// Deprecated thin wrapper kept for compatibility.
// The canonical login UI is now `componentshome/Login`.
import React from 'react';
import { Login as HomeLogin } from '../componentshome/Login';

// eslint-disable-next-line no-console
console.warn('components/Auth/Login.jsx is deprecated — use componentshome/Login instead');

const Login = (props) => {
  return <HomeLogin {...props} />;
};

export default Login;