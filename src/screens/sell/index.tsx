import Input from '@/components/ui/input';
import { FC, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Button from '@/components/ui/button';
import { BASELINE_THEME, getMobileTheme } from '@/constants';
import { CompactTable } from '@table-library/react-table-library/compact';
import { useTheme } from '@table-library/react-table-library/theme';
import { FeniksModal } from '@/components/feniks-modal';
import { useWalletConnection } from '@/hooks/useWalletConnection';
import { TOKEN_SALE_CONFIG } from '@/config/tokenSale';
import { loadSellHistoryFromWallet, SellRecord } from '@/services/sellHistory';
import useMediaQuery from '@/hooks/useMediaQuery';

const truncateHash = (hash: string) => `${hash.slice(0, 6)}...${hash.slice(-4)}`;
const mobileWidths = ['32.76%', '26.21%', '41.02%'];

export const SellScreen: FC = () => {
  const isSmallMobile = useMediaQuery('(max-width:1171px)');
  const theme = useTheme(isSmallMobile ? getMobileTheme(mobileWidths) : BASELINE_THEME);
  const [amount, setAmount] = useState('');
  const [paymentAmount, setPaymentAmount] = useState('0');
  const [modalOpen, setModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<SellRecord[]>([]);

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

  const { account, provider, sell } = useWalletConnection();

  useEffect(() => {
    const load = async () => {
      if (!account) {
        setHistory([]);
        return;
      }
      const records = await loadSellHistoryFromWallet(provider, account);
      setHistory(records);
    };
    load();
  }, [account, provider]);

  useEffect(() => {
    if (!amount) {
      setPaymentAmount('0');
      return;
    }
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) {
      setPaymentAmount('0');
      return;
    }
    setPaymentAmount((num * TOKEN_SALE_CONFIG.tokenPrice).toFixed(2));
  }, [amount]);

  const data = useMemo(() => ({ nodes: history }), [history]);

  const columns = useMemo(
    () => [
      {
        label: 'Сумма',
        renderCell: (item: SellRecord) => (
          <div className='flex gap-3 items-center'>
            {item.paymentTokenAmount} {TOKEN_SALE_CONFIG.paymentToken.symbol}
          </div>
        ),
      },
      {
        label: 'Дата',
        renderCell: (item: SellRecord) =>
          new Date(item.timestamp).toLocaleString('ru-RU', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            // hour: '2-digit',
            // minute: '2-digit',
          }),
      },
      {
        label: 'Hash транзакции',
        renderCell: (item: SellRecord) => (
          <a
            className='text-[#EAD095] underline'
            href={`${TOKEN_SALE_CONFIG.network.explorerUrl}/tx/${item.txHash}`}
            target='_blank'
            rel='noreferrer'
          >
            {truncateHash(item.txHash)}
          </a>
        ),
      },
    ],
    [],
  );

    const copy = () => {
    const text = TOKEN_SALE_CONFIG.treasuryAddress;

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

  const handleSell = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const num = Number(amount);

      await sell(amount);

      const records = await loadSellHistoryFromWallet(provider, account);
      setHistory(records);
      setModalOpen(true);
      setAmount('');
    } catch (error) {
      console.error('Sell error:', error);
      setErrorMessage(error instanceof Error ? error.message : 'Не удалось выполнить продажу');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='flex p-4 gap-20 w-full h-full max-small-mobile:flex-col max-small-mobile:gap-6'>
      <div className='flex flex-col gap-4'>
        <span className='text-xl text-[#EAD095]'>Новая продажа</span>

        <div className='flex flex-col gap-1'>
          <p className='text-[#EAD095]'>Цена</p>
          <p className='text-white font-light text-[14px]'>
            1 {TOKEN_SALE_CONFIG.projectTokenSymbol} = {TOKEN_SALE_CONFIG.tokenPrice}{' '}
            {TOKEN_SALE_CONFIG.paymentToken.symbol}
          </p>
        </div>

        <div className='flex flex-col gap-1'>
          <p className='text-[#EAD095]'>
            Введите количество {TOKEN_SALE_CONFIG.projectTokenSymbol}
          </p>
          <Input
            type='number'
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            containerClassName='mb-3'
            min='0'
          />
        </div>

        <div className='flex flex-col gap-1'>
          <p className='text-[#EAD095]'>Номер кошелька</p>
          <div className='flex gap-1 text-white font-light text-[14px] items-center break-all max-small-mobile:max-w-[300px] '>
            <span className='max-small-mobile:max-w-[300px] max-small-mobile:truncate'>
              {TOKEN_SALE_CONFIG.treasuryAddress}
            </span>
            <Image
              className='cursor-pointer'
              onClick={copy}
              width={14}
              height={14}
              src='/copy.svg'
              alt='copy'
            />
          </div>
        </div>

        <div className='flex flex-col gap-1'>
          <p className='text-[#EAD095]'>Сумма</p>
          <div className='text-white font-light text-[25px]'>
            {paymentAmount} {TOKEN_SALE_CONFIG.paymentToken.symbol}
          </div>
        </div>

        <Button onClick={handleSell} className='w-[140px]' disabled={!amount || isLoading}>
          {isLoading ? 'Обработка...' : 'Продать'}
        </Button>
      </div>
      <div className='flex flex-col gap-4 w-full'>
        <span className='text-xl text-[#EAD095]'>История продаж</span>
        {history.length ? (
          <CompactTable
            key={String(isSmallMobile)}
            columns={columns}
            data={data}
            theme={theme}
            layout={layout}
          />
        ) : (
          <p className='text-s'>У вас пока нет продаж</p>
        )}
      </div>
      {modalOpen ? (
        <FeniksModal
          title='Продажа прошла успешно'
          subtitle='Транзакция будет отображена в таблице ниже'
          close={() => setModalOpen(false)}
        />
      ) : null}
      {errorMessage ? (
        <FeniksModal
          title='Ошибка продажи'
          subtitle={errorMessage}
          close={() => setErrorMessage(null)}
        />
      ) : null}
    </div>
  );
};
