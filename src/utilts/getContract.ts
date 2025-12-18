import { ethers, InterfaceAbi } from 'ethers';

export default async function getContract(address: string, abi: InterfaceAbi) {
  if (!window.ethereum) {
    throw new Error('Ethereum provider not found. Please install MetaMask.');
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = provider.getSigner();

  const contract = new ethers.Contract(address, abi, await signer);

  return contract;
}
