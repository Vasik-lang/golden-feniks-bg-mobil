import { BrowserProvider, JsonRpcProvider, ethers } from 'ethers';
import { TOKEN_SALE_CONFIG } from '@/config/tokenSale';

export type SellRecord = {
  id: string;
  tokenAmount: number;
  paymentTokenAmount: string;
  txHash: string;
  timestamp: string;
};

const TRANSFER = new ethers.Interface([
  'event Transfer(address indexed from, address indexed to, uint256 value)',
]);
const TRANSFER_TOPIC = ethers.id('Transfer(address,address,uint256)');

const getProvider = (provider?: BrowserProvider | null) => {
  if (provider) return provider;
  if (window.ethereum) {
    return new BrowserProvider(window.ethereum);
  }
  return new JsonRpcProvider();
};

const toTopic = (address: string | undefined) =>
  address ? ethers.zeroPadValue(ethers.getAddress(address), 32) : null;

export const loadSellHistoryFromWallet = async (
  provider: BrowserProvider | null,
  account: string,
): Promise<SellRecord[]> => {
  if (!account) return [];

  const resolved = getProvider(provider);

  const logs = await resolved.getLogs({
    address: ethers.getAddress(TOKEN_SALE_CONFIG.paymentToken.address),
    topics: [TRANSFER_TOPIC, toTopic(TOKEN_SALE_CONFIG.treasuryAddress), toTopic(account)],
    fromBlock: 0,
    toBlock: 'latest',
  });

  const records = await Promise.all(
    logs.map(async (log) => {
      const parsed = TRANSFER.parseLog(log);
      const rawValue = parsed?.args[2];
      const paymentAmount = Number(
        ethers.formatUnits(rawValue, TOKEN_SALE_CONFIG.paymentToken.decimals),
      );
      const block = await resolved.getBlock(log.blockNumber);
      const timestamp =
        block && block.timestamp
          ? new Date(block.timestamp * 1000).toISOString()
          : new Date().toISOString();

      return {
        id: log.transactionHash,
        tokenAmount: Math.floor(paymentAmount / TOKEN_SALE_CONFIG.tokenPrice) || 1,
        paymentTokenAmount: paymentAmount.toFixed(2),
        txHash: log.transactionHash,
        timestamp,
      };
    }),
  );

  return records.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};
