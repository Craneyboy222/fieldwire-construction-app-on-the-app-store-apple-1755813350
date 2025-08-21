import React from 'react';

const AppLayout = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Enterprise App</title>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
};

export default AppLayout;
