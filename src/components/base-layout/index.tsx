import { FC, ReactNode } from 'react';
import { Header } from '../header';
import { Footer } from '../Footer';

interface IProps {
  children: ReactNode;
}

export const BaseLayout: FC<IProps> = ({ children }) => {
  return (
    <div className='flex flex-col justify-between h-screen overflow-y-auto'>
      <div className='flex flex-col flex-1'>
        <Header />
        {children}
      </div>
      <Footer />
    </div>
  );
};
