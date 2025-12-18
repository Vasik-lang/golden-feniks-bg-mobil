'use client';
import { FC, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { BASELINE_THEME, getMobileTheme } from '@/constants';
import { CompactTable } from '@table-library/react-table-library/compact';
import { useTheme } from '@table-library/react-table-library/theme';
import Button from '@/components/ui/button';
import useMediaQuery from '@/hooks/useMediaQuery';
import { useWalletConnection } from '@/hooks/useWalletConnection';
import { loadReferralsFromWallet, ReferralRecord } from '@/services/referrals';

const mobileWidths = ['32.86%', '21.43%', '20%', '25.71%'];

const COLUMNS = [
  {
    label: 'Пользователь',
    renderCell: (item: ReferralRecord) => (
      <div className='flex gap-3 items-center'>
        <Image width={24} height={24} src={'/user.svg'} alt='user' />
        {item.address}
      </div>
    ),
  },

  { label: 'Уровень', renderCell: (item: ReferralRecord) => item.level },
  { label: 'Кто пригласил', renderCell: (item: ReferralRecord) => item.referrer },
];

const COLUMNS_MOBILE = [
  {
    key: 'user',
    label: 'Пользователь',
    renderCell: (item: ReferralRecord) => (
      <div className='flex gap-3 items-center'>
        <Image width={24} height={24} src={'/user.svg'} alt='user' />
        {item.address}
      </div>
    ),
  },
  {
    key: 'level',
    label: 'Уровень',

    renderCell: (item: ReferralRecord) => item.level,
  },
  { label: 'Кто пригласил', renderCell: (item: ReferralRecord) => item.referrer },
];

export const ReferralsScreen: FC = () => {
  const isSmallMobile = useMediaQuery('(max-width:1171px)');
  const responsiveColums = isSmallMobile ? COLUMNS_MOBILE : COLUMNS;
  const theme = useTheme(isSmallMobile ? getMobileTheme(mobileWidths) : BASELINE_THEME);
  const { account, provider } = useWalletConnection();
  const [nodes, setNodes] = useState<ReferralRecord[]>([]);

  const copy = () => {
    const text = 'https://site.ru/ref238907492374';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  };

  useEffect(() => {
    const load = async () => {
      if (!account) {
        setNodes([]);
        return;
      }
      const records = await loadReferralsFromWallet(provider, account);
      setNodes(records);
    };

    load();
  }, [account, provider]);

  const data = useMemo(
    () => ({
      nodes,
    }),
    [nodes],
  );

  const layout = isSmallMobile
    ? {
        custom: true,
        horizontalScroll: false,
        fixedHeader: true,
      }
    : {
        custom: false,
        horizontalScroll: false,
        fixedHeader: false,
      };

  return (
    <div className='flex bg-black/70 p-4 max-small-mobile:px-0'>
      {nodes.length ? (
        <CompactTable
          key={String(isSmallMobile)}
          columns={responsiveColums}
          data={data}
          theme={theme}
          layout={layout}
        />
      ) : (
        <div className='flex flex-col gap-4 p-4 max-small-mobile:p-0'>
          <span className='text-xl text-[#EAD095]'>У вас пока нет приглашенных пользователей</span>
          <span className='text-s text-white'>Добавьте своего первого реферала</span>
          <p className='text-[#EAD095]'>Реферальная ссылка</p>
          <a
            href='https://site.ru/ref238907492374'
            target='_blank'
            className='text-white font-light text-[14px] underline'
          >
            site.ru/ref238907492374
          </a>
          <Button onClick={copy} className='w-fit'>
            Копировать
          </Button>
        </div>
      )}
    </div>
  );
};
