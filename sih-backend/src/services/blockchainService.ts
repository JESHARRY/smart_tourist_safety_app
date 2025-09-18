import { ethers } from 'ethers';
import type { ITourist } from '../models/Tourist.js';
import fs from 'fs';
import path from 'path';

let cachedContract: ethers.Contract | null = null;

function getContract(): ethers.Contract {
  if (cachedContract) return cachedContract;
  const rpc = process.env.POLYGON_RPC || 'https://rpc-mumbai.maticvigil.com';
  const privateKey = process.env.PRIVATE_KEY || '0x' + '0'.repeat(64);
  const address = process.env.CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000';

  const provider = new ethers.JsonRpcProvider(rpc);
  const wallet = new ethers.Wallet(privateKey, provider);

  const abiPath = process.env.CONTRACT_ABI_PATH || path.join(process.cwd(), 'sih-contracts', 'artifacts', 'contracts', 'TouristIDManager.sol', 'TouristIDManager.json');
  let abi: any;
  if (fs.existsSync(abiPath)) {
    const json = JSON.parse(fs.readFileSync(abiPath, 'utf-8'));
    abi = json.abi || json;
  } else {
    // Minimal interface to allow mock/testing
    abi = [
      {
        "inputs": [
          {"internalType":"address","name":"wallet","type":"address"},
          {"internalType":"bytes32","name":"kycHash","type":"bytes32"},
          {"internalType":"string","name":"itineraryURI","type":"string"},
          {"internalType":"uint256","name":"validUntil","type":"uint256"}
        ],
        "name":"mintTourist",
        "outputs":[{"internalType":"uint256","name":"id","type":"uint256"}],
        "stateMutability":"nonpayable",
        "type":"function"
      }
    ];
  }
  cachedContract = new ethers.Contract(address, abi, wallet);
  return cachedContract;
}

export async function mintTouristOnChain(tourist: ITourist): Promise<{ txHash: string; tokenId: string }>{
  const contract = getContract();
  const wallet = tourist.walletAddress || ethers.ZeroAddress;
  const kycBytes32 = ethers.keccak256(ethers.toUtf8Bytes(tourist.kycHash));
  const itineraryURI = '';
  const validUntil = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7; // 1 week
  const tx = await contract.mintTourist(wallet, kycBytes32, itineraryURI, validUntil);
  const receipt = await tx.wait();
  // Try to parse tokenId from event or return 0
  let tokenId = '0';
  try {
    const events = receipt?.logs || [];
    if (events.length > 0) {
      // naive parse if possible
      tokenId = tx?.value?.toString?.() || '0';
    }
  } catch {}
  return { txHash: tx.hash, tokenId };
}


