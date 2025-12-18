'use client';
import { FC, Suspense, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { Sidebar } from '@/components/sidebar';
import { MainInfo } from '@/components/main-info';

export const HomeScreen: FC = () => {
  const { push } = useRouter();

  useEffect(() => {
    if (!localStorage.getItem('accessToken')) {
      push('/auth');
    }
  }, []);

  return (
    <main className='flex bg-black/70 max-small-mobile:flex max-small-mobile:flex-col  max-small-mobile:gap-[34px]  max-small-mobile:pb-16 '>
      <Sidebar />
      <Suspense>
        <MainInfo />
      </Suspense>
    </main>
  );
};
