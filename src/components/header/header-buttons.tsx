import Button from '../ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useWalletConnection } from '@/hooks/useWalletConnection';
import { FC, useEffect, useState } from 'react';
import { logout } from '@/services/auth';
import { useUserInfoContext } from '@/contexts/userContext';

export const HeaderButtons: FC = () => {
  const { push } = useRouter();
  const { account, loadSavedWallet } = useWalletConnection();
  const { userInfo, clearUserInfo } = useUserInfoContext();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    loadSavedWallet();
    if (typeof window !== 'undefined') {
      setIsLoggedIn(!!localStorage.getItem('accessToken'));
    }
  }, []);

  const accLogout = async () => {
    await logout();
    clearUserInfo();
    push('/auth');
  };

  const login = () => {
    if (isLoggedIn) return;
    push('/auth')
  }

  return (
    <div className='flex items-center justify-between gap-2'>
      <Button onClick={() => push('/wallet-connection')} className='max-w-[191px] truncate' ghost>
        {account ? account : 'Подключить кошелек'}
      </Button>
     {isLoggedIn ?  <Button onClick={accLogout} className='max-w-[191px] truncate' ghost>
        Выйти
      </Button> : null}
      <Button onClick={login} className='max-small-mobile:px-6' ghost>
        <div className='flex justify-center items-center gap-2'>
          <Image src='/user.svg' alt='avatar' width={24} height={24} className='rounded-full' />
          {isLoggedIn ? userInfo?.nickname : 'Войти'}
        </div>
      </Button>
    </div>
  );
};
