# Deploying the Voting Contract to Sepolia

## Prerequisites
- MetaMask wallet with Sepolia ETH (get from https://sepoliafaucet.com/)
- Remix IDE (https://remix.ethereum.org/)

## Deployment Steps

1. **Open Remix IDE**
   - Go to https://remix.ethereum.org/

2. **Create Contract File**
   - Create a new file: `VotingContract.sol`
   - Copy the entire contract code from `VotingContract.sol`

3. **Compile Contract**
   - Go to "Solidity Compiler" tab (left sidebar)
   - Select compiler version: `0.8.0` or higher
   - Click "Compile VotingContract.sol"

4. **Deploy to Sepolia**
   - Go to "Deploy & Run Transactions" tab
   - Environment: Select "Injected Provider - MetaMask"
   - Make sure MetaMask is connected to Sepolia testnet
   - Click "Deploy"
   - Confirm transaction in MetaMask

5. **Copy Contract Address**
   - After deployment, copy the contract address from Remix
   - You'll need this address for the dApp

6. **Update dApp Configuration**
   - Open `src/app/page.tsx`
   - Find the line: `const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS_HERE"`
   - Replace with your deployed contract address

## Contract ABI
The ABI is already included in the dApp code. No need to copy it separately.

## Verify Deployment
- Check your contract on Sepolia Etherscan: https://sepolia.etherscan.io/
- Search for your contract address
- You should see the deployment transaction

## Get Test ETH
If you need Sepolia ETH for testing:
- https://sepoliafaucet.com/
- https://www.infura.io/faucet/sepolia
- https://faucet.quicknode.com/ethereum/sepolia

