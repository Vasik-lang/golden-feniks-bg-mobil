import { BrowserProvider, Contract, JsonRpcProvider, Provider, ethers } from 'ethers';

const REFERRAL_REGISTRY_ABI = [
  {
    inputs: [{ internalType: 'address', name: 'referrer', type: 'address' }],
    name: 'getDirectReferrals',
    outputs: [{ internalType: 'address[]', name: '', type: 'address[]' }],
    stateMutability: 'view',
    type: 'function',
  },
];
const REFERRAL_REGISTRY_ADDRESS = '0xE51AA0815AC278869da890dAe596a92EAad4F7C9';

export interface ReferralRecord {
  id: string;
  address: string;
  level: number;
  referrer: string;
}

const getProvider = (provider?: BrowserProvider | null) => {
  if (provider) return provider;
  if (window.ethereum) return new BrowserProvider(window.ethereum);
  return new JsonRpcProvider();
};

const getAllReferrals = async (
  contract: Contract,
  addresses: string[],
  level = 1,
  maxLevel = 10,
  visited = new Set<string>(),
): Promise<ReferralRecord[]> => {
  if (!addresses.length || level > maxLevel) return [];

  const valid = addresses.filter(
    (a) => a && a !== ethers.ZeroAddress && !visited.has(a.toLowerCase()),
  );
  if (!valid.length) return [];

  const data = await Promise.all(valid.map((a) => contract.getDirectReferrals(a).catch(() => [])));

  const all: ReferralRecord[] = [];
  const next: string[] = [];

  valid.forEach((referrer, i) => {
    visited.add(referrer.toLowerCase());
    const referrals = (data[i] || []).filter(
      (r: string) => r && r !== ethers.ZeroAddress && !visited.has(r.toLowerCase()),
    );

    referrals.forEach((r: string) => {
      all.push({ address: r, level, referrer, id: r });
      next.push(r);
    });
  });

  if (next.length && level < maxLevel) {
    all.push(...(await getAllReferrals(contract, next, level + 1, maxLevel, visited)));
  }

  return all;
};

export const loadReferralsFromWallet = async (
  provider: BrowserProvider | null,
  account: string,
  maxLevel = 10,
): Promise<ReferralRecord[]> => {
  if (!account) return [];

  const actualProvider = getProvider(provider);
  const contract = new Contract(REFERRAL_REGISTRY_ADDRESS, REFERRAL_REGISTRY_ABI, actualProvider);

  return await getAllReferrals(contract, [account], 1, maxLevel, new Set());
};
