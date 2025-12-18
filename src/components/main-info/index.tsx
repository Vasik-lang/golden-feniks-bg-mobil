'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { ReferralsScreen } from '@/screens/referalls';
import { BuyScreen } from '@/screens/buy';
import { SellScreen } from '@/screens/sell';
import { CashbackScreen } from '@/screens/cashback';
import { Suspense, useLayoutEffect } from 'react';
import Tabs from '../tabs';

const tabs = [
  {
    key: 'Рефералы',
    value: 'ref',
  },
  {
    key: 'Купить',
    value: 'buy',
  },
  {
    key: 'Продать',
    value: 'sell',
  },
  {
    key: 'Кешбек',
    value: 'cashback',
  },
];

export const MainInfo = () => {
  const params = useSearchParams();
  const { replace } = useRouter();

  const tabName = params.get('tab');

  const handleChangeTab = (name: string) => {
    const currentTab = tabs.find((tab) => tab.key === name);
    const params = new URLSearchParams();
    params.set('tab', currentTab?.value ?? '');
    replace(`/home/?${params}`);
  };

  const getCurrentLayout = () => {
    switch (params.get('tab')) {
      case 'ref':
        return <ReferralsScreen />;
      case 'buy':
        return <BuyScreen />;
      case 'sell':
        return <SellScreen />;
      case 'cashback':
        return <CashbackScreen />;
      default:
        return <ReferralsScreen />;
    }
  };

  useLayoutEffect(() => {
    if (tabName) return;
    const params = new URLSearchParams();
    params.set('tab', 'ref');
    replace(`/home/?${params}`);
  }, []);

  return (
    <div className='w-full flex flex-col items-left border-l border-[#EAD09580] pt-6 h-full flex-1 max-small-mobile:pt-0 max-small-mobile:border-0'>
      <div className='flex'>
        <Tabs
          tabs={tabs.map((item) => item.key)}
          onChange={handleChangeTab}
          defaultIndex={tabs.findIndex((tab) => tab.value === tabName)}
          className='w-fit py-3 px-4 h-11 text-[#EAD095] border border-none bg-transparent!'
        />
      </div>
      <Suspense>{getCurrentLayout()}</Suspense>
    </div>
  );
};
