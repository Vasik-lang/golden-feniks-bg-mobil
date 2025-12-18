'use client';
import { BrowserProvider, ethers } from 'ethers';
import { useRouter } from 'next/navigation';
import { createContext, useEffect, useState, ReactNode } from 'react';
import { TOKEN_SALE_CONFIG } from '@/config/tokenSale';
import { PurchaseRecord } from '@/services/purchaseHistory';
import { SellRecord } from '@/services/sellHistory';

interface WalletContextType {
  account: string;
  provider: BrowserProvider | null;
  connectWallet: (onError?: () => void) => Promise<void>;
  disconnectWallet: (onSuccess: () => void) => void;
  loadSavedWallet: () => void;
  buy: (amount: string) => Promise<PurchaseRecord>;
  sell: (amount: string) => Promise<SellRecord>;
}

export const WalletContext = createContext<WalletContextType | undefined>(undefined);

interface WalletProviderProps {
  children: ReactNode;
}

const PAYMENT_TOKEN_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function transfer(address to, uint256 value) returns (bool)',
];

const checkMetaMask = () => typeof window !== 'undefined' && !!window.ethereum;

const requestNetworkSwitch = async () => {
  if (!window.ethereum || !TOKEN_SALE_CONFIG.network?.chainIdHex) return;
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: TOKEN_SALE_CONFIG.network.chainIdHex }],
    });
  } catch (error) {
    throw new Error(`Переключите сеть MetaMask на ${TOKEN_SALE_CONFIG.network.name}`);
  }
};

const ensureCorrectNetwork = async (provider: BrowserProvider) => {
  if (!TOKEN_SALE_CONFIG.network?.chainId) return;
  const network = await provider.getNetwork();
  if (Number(network.chainId) === TOKEN_SALE_CONFIG.network.chainId) {
    return;
  }
  await requestNetworkSwitch();
};

export const WalletProvider = ({ children }: WalletProviderProps) => {
  const [account, setAccount] = useState('');
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const { push } = useRouter();

  const connectWallet = async (onError?: () => void) => {
    if (!checkMetaMask()) {
      onError?.();
      return;
    }

    try {
      const accounts = await window.ethereum?.request({
        method: 'eth_requestAccounts',
      });

      if (!accounts || !accounts.length) {
        throw new Error('MetaMask не вернул адрес');
      }

      const web3Provider = new ethers.BrowserProvider(window.ethereum!);
      await ensureCorrectNetwork(web3Provider);
      setAccount(accounts[0]);
      setProvider(web3Provider);
      push('/home');
      localStorage.setItem('wallet', accounts[0]);
    } catch (error) {
      console.error('Wallet connect error:', error);
      onError?.();
    }
  };

  useEffect(() => {
    if (!checkMetaMask()) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length > 0) {
        setAccount(accounts[0]);
      } else {
        setAccount('');
      }
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    window.ethereum?.on('accountsChanged', handleAccountsChanged);
    window.ethereum?.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum?.removeListener('chainChanged', handleChainChanged);
    };
  }, []);



  const disconnectWallet = (onSuccess: () => void) => {
    setAccount('');
    setProvider(null);
    localStorage.removeItem('wallet');
    onSuccess();
  };

  const loadSavedWallet = () => {
    if (!checkMetaMask()) return;
    const savedWallet = localStorage.getItem('wallet');
    if (!savedWallet) return;
    setAccount(savedWallet);
    const web3Provider = new ethers.BrowserProvider(window.ethereum!);
    setProvider(web3Provider);
  };

  const buy = async (amount: string): Promise<PurchaseRecord> => {
    if (!provider || !account) {
      throw new Error('Сначала подключите кошелек');
    }

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      throw new Error('Введите корректное количество токенов');
    }

    const tokenAmount = Math.floor(parsedAmount);
    if (tokenAmount <= 0) {
      throw new Error('Количество токенов должно быть больше нуля');
    }

    try {
      await ensureCorrectNetwork(provider);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Не удалось проверить сеть');
    }

    try {
      const signer = await provider.getSigner();
      const paymentTokenContract = new ethers.Contract(
        TOKEN_SALE_CONFIG.paymentToken.address,
        PAYMENT_TOKEN_ABI,
        signer,
      );

      const costPerToken = ethers.parseUnits(
        TOKEN_SALE_CONFIG.tokenPrice.toString(),
        TOKEN_SALE_CONFIG.paymentToken.decimals,
      );
      const totalCost = costPerToken * BigInt(tokenAmount);

      const balance = await paymentTokenContract.balanceOf(account);
      if (balance < totalCost) {
        throw new Error('Недостаточно средств на выбранном кошельке');
      }

      const allowance = await paymentTokenContract.allowance(
        account,
        TOKEN_SALE_CONFIG.saleContractAddress,
      );
      if (allowance < totalCost) {
        const approveTx = await paymentTokenContract.approve(
          TOKEN_SALE_CONFIG.saleContractAddress,
          totalCost,
        );
        await approveTx.wait();
      }

      // TODO: заменить на реальный вызов контракта продажи токенов
      const txHash = ethers.hexlify(ethers.randomBytes(32));
      const paymentTokenAmount = (TOKEN_SALE_CONFIG.tokenPrice * tokenAmount).toFixed(2);

      return {
        id: txHash,
        tokenAmount,
        paymentTokenAmount,
        txHash,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Buy error:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Не удалось выполнить покупку');
    }
  };

  const sell = async (amount: string): Promise<SellRecord> => {
    if (!provider || !account) {
      throw new Error('Сначала подключите кошелек');
    }

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      throw new Error('Введите корректное количество токенов');
    }

    try {
      await ensureCorrectNetwork(provider);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Не удалось проверить сеть');
    }

    try {
      const signer = await provider.getSigner();
      const paymentTokenContract = new ethers.Contract(
        TOKEN_SALE_CONFIG.paymentToken.address,
        PAYMENT_TOKEN_ABI,
        signer,
      );

      const value = ethers.parseUnits(
        parsedAmount.toString(),
        TOKEN_SALE_CONFIG.paymentToken.decimals,
      );

      const tx = await paymentTokenContract.transfer(
        TOKEN_SALE_CONFIG.treasuryAddress,
        value,
      );
      const receipt = await tx.wait();
      const txHash = receipt.hash || tx.hash;

      return {
        id: txHash,
        tokenAmount: parsedAmount,
        paymentTokenAmount: parsedAmount.toFixed(2),
        txHash,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Sell error:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Не удалось выполнить продажу');
    }
  };

  const value: WalletContextType = {
    account,
    provider,
    connectWallet,
    disconnectWallet,
    loadSavedWallet,
    buy,
    sell,
  };

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
};
