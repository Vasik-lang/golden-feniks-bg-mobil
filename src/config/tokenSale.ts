'use client';

export const TOKEN_SALE_CONFIG = {
  tokenPrice: 69,
  projectTokenSymbol: 'GF',
  paymentToken: {
    symbol: 'USDT',
    address: '0xd293cc5ba83153bdd8c7a3749bd7604Ed67D22c8',
    decimals: 18,
  },
  saleContractAddress: '0x2ba0206A02Aa5868aac2E22E65A6c836A60E8F22',
  treasuryAddress: '0x830F08B75bae1D43Cf49aD033c049D3F361Adf53',
  network: {
    chainId: 11155111,
    chainIdHex: '0xaa36a7',
    name: 'Sepolia',
    explorerUrl: 'https://sepolia.etherscan.io',
  },
  historyLimit: 50,
};

export type TokenSaleConfig = typeof TOKEN_SALE_CONFIG;
