'use client';
import useMediaQuery from '@/hooks/useMediaQuery';
import { cn } from '@/utilts/cn';
import { FC } from 'react';
import { legal, menu1, menu2 } from './constants';
import { FooterMenu } from './footer-menu';

export const Footer: FC = () => {
  const isSmallMobile = useMediaQuery('(max-width:1171px)');

  return (
    <footer
      className={cn('bg-[#00000080] backdrop-blur-sm border-t border-t-[#FFFFFF66]', {
        'px-[72px] py-8 grid grid-cols-[262px_262px_262px_262px] gap-4': !isSmallMobile,
        'flex flex-col gap-8 p-8': isSmallMobile,
      })}
    >
      <h3 className='font-semibold text-[15px] tracking-[-3%] text-[#EAD095] max-small-mobile:text-[29px]'>
        GOLDEN FENIKS
      </h3>

      {isSmallMobile ? (
        <div className='grid grid-cols-2 gap-2'>
          <FooterMenu items={menu1} />
          <FooterMenu items={menu2} />
        </div>
      ) : (
        <>
          <FooterMenu items={menu1} />
          <FooterMenu items={menu2} />
        </>
      )}

      <FooterMenu items={legal} title='Правовая информация' />
    </footer>
  );
};
