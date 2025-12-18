'use client';
import { FC, useState } from 'react';

import useMediaQuery from '@/hooks/useMediaQuery';
import { HeaderButtons } from './header-buttons';
import { Burger } from './burger';

export const Header: FC = () => {
  const isSmallMobile = useMediaQuery('(max-width:1171px)');
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toogleOpen = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <header className='py-8 px-[72px] flex flex-col gap-[23px] border-b border-[#FFFFFF66] backdrop-blur-sm bg-[#00000066] max-small-mobile:px-6 max-small-mobile:py-[22px]'>
      <div className='flex justify-between items-center'>
        <h2 className='font-semibold text-[32px] text-[#EAD095]'>
          {isSmallMobile ? 'GF' : 'GOLDEN FENIKS'}
        </h2>
        {!isSmallMobile && <HeaderButtons />}
        {isSmallMobile && <Burger isOpen={isOpen} toogleOpen={toogleOpen} />}
      </div>
      {isSmallMobile && isOpen && <HeaderButtons />}
    </header>
  );
};
