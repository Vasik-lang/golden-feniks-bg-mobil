'use client';
import Button from '@/components/ui/button';
import { FC, useState } from 'react';
import Image from 'next/image';

import { FeniksModal } from '@/components/feniks-modal';
import { useRouter } from 'next/navigation';
import { useWalletConnection } from '@/hooks/useWalletConnection';

export const WalletConnection: FC = () => {
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isDisconnectModalOpen, setIsDisconnectModalOpen] = useState(false);
  const { push } = useRouter();
  const { connectWallet, disconnectWallet, account } = useWalletConnection();

  return (
    <div className='flex flex-col gap-5 max-w-[636px] mx-auto max-small-mobile:mt-[65px] max-small-mobile:gap-[17px]'>
      <h1 className='text-[#EAD095] font-semibold text-[72px] text-center max-small-mobile:text-[40px]'>
        Подключение кошелька
      </h1>
      <div className='flex flex-col gap-6 mx-3'>
        <Button
          onClick={() => connectWallet(() => setIsErrorModalOpen(true))}
          ghost
          blur
          className='max-w-[600px] h-12'
        >
          <div className='flex justify-center items-center gap-2'>
            <Image src='/metamask.svg' alt='metamask' width={24} height={24} />
            MetaMask
          </div>
        </Button>

        {!account && (
          <Button onClick={() => push('home')} ghost blur className='max-w-[600px]'>
            Пропустить
          </Button>
        )}

        {account && (
          <Button
            onClick={() => disconnectWallet(() => setIsDisconnectModalOpen(true))}
            ghost
            blur
            className='max-w-[600px]'
          >
            Отвязать кошелек
          </Button>
        )}
      </div>
      {isWalletModalOpen && (
        <FeniksModal
          title='Кошелек добавлен'
          subtitle='Войдите в него или воспользуйтесь другим email'
          close={() => setIsWalletModalOpen(false)}
        />
      )}

      {isErrorModalOpen && (
        <FeniksModal
          title='Ошибка'
          subtitle='Попробуйте еще раз'
          close={() => setIsErrorModalOpen(false)}
        />
      )}

      {isDisconnectModalOpen && (
        <FeniksModal title='Кошелек отвязан' close={() => setIsDisconnectModalOpen(false)} />
      )}
    </div>
  );
};
