import { FC, useEffect, useMemo, useState } from 'react';
import { BASELINE_THEME, getMobileTheme } from '@/constants';
import { CompactTable } from '@table-library/react-table-library/compact';
import { useTheme } from '@table-library/react-table-library/theme';
import useMediaQuery from '@/hooks/useMediaQuery';
import { useWalletConnection } from '@/hooks/useWalletConnection';
import {
  CashbackRecord,
  loadCashbackHistoryFromWallet,
} from '@/services/cashback';

const mobileWidths = ['18.80%', '30.48%', '27.92%', '22.79%'];

const COLUMNS = [
  {
    label: 'Номер',
    renderCell: (item: CashbackRecord) => (
      <div className='flex gap-3 items-center'>{item.number}</div>
    ),
  },
  { label: 'Сумма', renderCell: (item: CashbackRecord) => item.sum },
  {
    label: 'Кешбек',
    renderCell: (item: CashbackRecord) => item.cashback,
  },
  {
    label: 'Хэш транзакции',
    renderCell: (item: CashbackRecord) => item.hash
  }
];

export const CashbackScreen: FC = () => {
  const isSmallMobile = useMediaQuery('(max-width:1171px)');
  const theme = useTheme(
    isSmallMobile ? getMobileTheme(mobileWidths) : BASELINE_THEME,
  );
  const { account, provider } = useWalletConnection();
  const [cashbacks, setCashbacks] = useState<CashbackRecord[]>([]);

  useEffect(() => {
    const load = async () => {
      if (!account) {
        setCashbacks([]);
        return;
      }
      const records = await loadCashbackHistoryFromWallet(provider, account);
      setCashbacks(records);
    };

    load();
  }, [account, provider]);

  const data = useMemo(
    () => ({
      nodes: cashbacks,
    }),
    [cashbacks],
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
    <main className='flex bg-black/70 p-4'>
      {cashbacks.length ? (
        <CompactTable
          key={String(isSmallMobile)}
          columns={COLUMNS}
          data={data}
          theme={theme}
          layout={layout}
        />
      ) : (
        <span className='text-xl text-[#EAD095] pl-4'>
          У вас пока нет кешбека
        </span>
      )}
    </main>
  );
};
