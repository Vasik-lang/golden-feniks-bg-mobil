import { BrowserProvider, JsonRpcProvider, ethers } from 'ethers';

export type CashbackRecord = {
  id: string;
  number: number;
  sum: string;
  cashback: string;
  hash: string;
};

const CASHBACK = new ethers.Interface([
  'event CashbackDistributed(address indexed recipient, uint256 amount)',
]);

const LIQUIDITY_MANAGER_ADDRESS = '0xC804BF811BA50E00f37Bb19BcA68328Ac9730e4E';
const DECIMALS = 18;

const getProvider = (provider?: BrowserProvider | null) => {
  if (provider) return provider;
  if (window.ethereum) {
    return new BrowserProvider(window.ethereum);
  }
  return new JsonRpcProvider();
};

const formatAmount = (raw: bigint): string => {
  const asNumber = Number(ethers.formatUnits(raw, DECIMALS));

  return `${asNumber.toLocaleString('ru-RU', {
    maximumFractionDigits: 4,
  })} GF`;
};

export const loadCashbackHistoryFromWallet = async (
  provider: BrowserProvider | null,
  account: string,
): Promise<CashbackRecord[]> => {
  if (!account) return [];

  const resolved = getProvider(provider);

  const contract = new ethers.Contract(LIQUIDITY_MANAGER_ADDRESS, CASHBACK, resolved);
  const events = await contract.queryFilter(
    contract.filters.CashbackDistributed(account),
    0,
    'latest',
  );

  return events.map((event, index) => {
    const amount = (event as any).args.amount as bigint;
    const formattedAmount = formatAmount(amount);

    return {
      id: event.transactionHash,
      hash: event.transactionHash,
      number: index + 1,
      sum: formattedAmount,
      cashback: formattedAmount,
    };
  });
};
