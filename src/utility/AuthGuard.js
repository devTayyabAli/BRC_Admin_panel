// AuthGuard.js
import React from 'react';
import { Redirect, Route } from 'react-router-dom';

const AuthGuard = ({ children, ...rest }) => {
  const userData = localStorage.getItem('userData'); 
  const data = JSON.parse(userData)
  const isAuthenticated = Boolean(data?.accessToken)
  return (
    <Route
      {...rest}
      render={({ location }) =>
        isAuthenticated ? (
          children
        ) : (
          <Redirect
            to={{
              pathname: '/login',
              state: { from: location }
            }}
          />
        )
      }
    />
  );
};

export default AuthGuard;
