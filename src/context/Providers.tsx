import {HeroUIProvider} from '@heroui/react';
import {Provider} from 'react-redux';
import {store} from '../redux/store';

const Providers = ({children}: {children: React.ReactNode}) => {
  return (
    <>
      <Provider store={store}>
        <HeroUIProvider>{children}</HeroUIProvider>
      </Provider>
    </>
  );
};

export default Providers;
