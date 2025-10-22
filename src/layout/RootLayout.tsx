import {Button} from '@heroui/react';
import {Outlet} from 'react-router';

const RootLayout = () => {
  return (
    <div className="text-center max-w-7xl mx-auto">
      <h3 className="text-red-400">Hello</h3>

      <Button color="primary" variant="shadow">
        Hero UI Installed Successfully
      </Button>

      {/* //* Dynamic page load here */}
      <Outlet />
    </div>
  );
};

export default RootLayout;
