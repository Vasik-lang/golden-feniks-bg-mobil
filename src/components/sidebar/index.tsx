import { FC, useEffect, useState } from 'react';
import Image from 'next/image';
import { ethers } from 'ethers';
import { loadReferralsFromWallet } from '@/services/referrals';
import { useWalletConnection } from '@/hooks/useWalletConnection';
import { TOKEN_SALE_CONFIG } from '@/config/tokenSale';
import { useUserInfoContext } from '@/contexts/userContext';
import {loadUserInfo} from '@/services/userInfo';

const PAYMENT_TOKEN_ABI = ['function balanceOf(address owner) view returns (uint256)'];

export const Sidebar: FC = () => {
  const { account, provider } = useWalletConnection();
  const { userInfo } = useUserInfoContext();
  const [referralsCount, setReferralsCount] = useState(0);
  const [balance, setBalance] = useState('0');

  useEffect(() => {
    const loadReferrals = async () => {
      if (!account) {
        setReferralsCount(0);
        return;
      }
      const records = await loadReferralsFromWallet(provider, account);
      setReferralsCount(records.length);
    };

    loadReferrals();
  }, [account, provider]);

  useEffect(() => {
    const loadBalance = async () => {
      if (!account || !provider) {
        setBalance('0');
        return;
      }

        const contract = new ethers.Contract(
          TOKEN_SALE_CONFIG.paymentToken.address,
          PAYMENT_TOKEN_ABI,
          provider,
        );
        const raw = await contract.balanceOf(account);
        const formatted = Number(
          ethers.formatUnits(raw, TOKEN_SALE_CONFIG.paymentToken.decimals),
        ).toLocaleString('ru-RU', { maximumFractionDigits: 4 });
        setBalance(formatted);
    };

    loadBalance();
  }, [account, provider]);



  return (
    <div className='flex flex-col gap-6 py-18 pl-24 pr-32 max-small-mobile:px-3 max-small-mobile:pt-[17px] max-small-mobile:pb-0'>
      <div className='flex items-center gap-6'>
        <Image src='/user.svg' alt='avatar' width={86} height={86} className='rounded-full' />
        <div className='flex flex-col gap-1'>
          <p className='text-[#EAD095]'>{userInfo?.nickname}</p>
          {userInfo?.email ? (
            <p className='text-white font-light text-[12px]'>{userInfo.email}</p>
          ) : null}
        </div>
      </div>

      <div className='flex flex-col gap-1'>
        <p className='text-[#EAD095]'>Баланс</p>
        <p className='text-white font-light text-[14px]'>
          {balance} {TOKEN_SALE_CONFIG.projectTokenSymbol}
        </p>
      </div>

      <div className='flex flex-col gap-1'>
        <p className='text-[#EAD095]'>Приглашенные пользователи</p>
        <p className='text-white font-light text-[14px]'>{referralsCount}</p>
      </div>

      <div className='flex flex-col gap-1'>
        <p className='text-[#EAD095]'>Реферальная ссылка</p>
        {userInfo?.referralLink ? (
          <a
            href={userInfo.referralLink}
            target='_blank'
            className='text-white font-light text-[14px] underline'
          >
            {userInfo.referralLink}
          </a>
        ) : (
          <span className='text-white font-light text-[14px]'>—</span>
        )}
      </div>
    </div>
  );
};
