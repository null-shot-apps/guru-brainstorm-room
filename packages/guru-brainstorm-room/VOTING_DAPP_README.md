# 🗳️ Decentralized Voting dApp

A fully functional on-chain voting application built with React, ethers.js, and Solidity, deployed on Ethereum Sepolia testnet.

## ✨ Features

### Core Functionality
- 🔐 **Web3 Wallet Integration** - Connect with MetaMask
- 📊 **Multiple Polls** - Browse and vote on multiple active polls
- ✍️ **Create Polls** - Any user can create new polls with 2-3 options
- 🎯 **One Vote Per Wallet** - Blockchain-enforced voting integrity
- 📈 **Real-time Results** - Live vote counts and percentages
- 🎨 **Visual Progress Bars** - Beautiful vote distribution visualization
- 🚫 **Double-Vote Prevention** - Smart contract prevents duplicate votes
- ⚡ **Transaction Status** - Real-time feedback during vote submission
- ✅ **Vote History** - See if you've already voted on a poll

### Technical Features
- **Sepolia Testnet** - Safe testing environment with free test ETH
- **Smart Contract** - Transparent, immutable voting logic
- **Event Emission** - On-chain event tracking for all actions
- **Gas Optimized** - Efficient contract design
- **Responsive UI** - Works on desktop and mobile

## 🚀 Quick Start

### Prerequisites
1. **MetaMask Browser Extension**
   - Install from [metamask.io](https://metamask.io/)
   - Create or import a wallet

2. **Sepolia Test ETH**
   - Get free test ETH from:
     - [Sepolia Faucet](https://sepoliafaucet.com/)
     - [Infura Faucet](https://www.infura.io/faucet/sepolia)
     - [QuickNode Faucet](https://faucet.quicknode.com/ethereum/sepolia)

3. **Switch to Sepolia Network**
   - Open MetaMask
   - Click network dropdown (top)
   - Select "Sepolia test network"
   - If not visible, enable "Show test networks" in Settings

### Deploy the Smart Contract

1. **Open Remix IDE**
   - Go to [remix.ethereum.org](https://remix.ethereum.org/)

2. **Create Contract File**
   - Click "+" to create new file
   - Name it `VotingContract.sol`
   - Copy the contract code from `contracts/VotingContract.sol`

3. **Compile**
   - Go to "Solidity Compiler" tab (left sidebar)
   - Select compiler version `0.8.0` or higher
   - Click "Compile VotingContract.sol"

4. **Deploy**
   - Go to "Deploy & Run Transactions" tab
   - Environment: Select "Injected Provider - MetaMask"
   - Ensure MetaMask is on Sepolia network
   - Click "Deploy"
   - Confirm transaction in MetaMask popup
   - Wait for deployment confirmation

5. **Copy Contract Address**
   - After deployment, find your contract in "Deployed Contracts"
   - Click the copy icon next to the contract address
   - Save this address - you'll need it next!

### Configure the dApp

1. **Update Contract Address**
   - Open `src/app/page.tsx`
   - Find line 8: `const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS_HERE"`
   - Replace with your deployed contract address:
     ```typescript
     const CONTRACT_ADDRESS = "0xYourContractAddressHere";
     ```

2. **Save and Restart**
   - The app will automatically reload
   - You're ready to vote!

## 📖 How to Use

### Connect Wallet
1. Click "Connect MetaMask" button
2. Approve connection in MetaMask popup
3. Ensure you're on Sepolia network

### Create a Poll
1. Click "+ Create Poll" button
2. Enter your poll question
3. Add 2-3 voting options
4. Click "Create Poll"
5. Confirm transaction in MetaMask
6. Wait for confirmation (usually 10-20 seconds)

### Vote on a Poll
1. Browse available polls
2. Click on your preferred option
3. Confirm transaction in MetaMask
4. Wait for confirmation
5. See updated results immediately!

### View Results
- Vote counts update in real-time
- Progress bars show vote distribution
- Percentages calculated automatically
- Your vote is marked with a green checkmark

## 🏗️ Project Structure

```
guru-brainstorm-room/
├── contracts/
│   ├── VotingContract.sol      # Solidity smart contract
│   └── DEPLOYMENT.md            # Detailed deployment guide
├── src/
│   └── app/
│       ├── page.tsx             # Main dApp interface
│       ├── layout.tsx           # App layout
│       └── globals.css          # Global styles
├── package.json
└── VOTING_DAPP_README.md        # This file
```

## 🔧 Smart Contract Details

### Contract Functions

**Public Functions:**
- `createPoll(title, options)` - Create a new poll
- `vote(pollId, optionIndex)` - Cast a vote
- `getPoll(pollId)` - Get poll details
- `hasUserVoted(pollId, voter)` - Check if address voted
- `getTotalPolls()` - Get total number of polls

**Events:**
- `PollCreated(pollId, title, creator)` - Emitted when poll is created
- `VoteCast(pollId, voter, optionIndex)` - Emitted when vote is cast

### Security Features
- ✅ One vote per address per poll
- ✅ Input validation (2-3 options required)
- ✅ Empty string prevention
- ✅ Poll existence checks
- ✅ Active poll verification

## 🎨 UI Components

### Wallet Connection Module
- MetaMask detection
- Network validation (Sepolia only)
- Account display with truncated address

### Poll Creation Form
- Title input
- 2-3 option fields
- Dynamic option addition
- Form validation

### Poll Cards
- Poll title and ID
- Total vote count
- Vote status indicator
- Clickable voting options

### Results Visualization
- Animated progress bars
- Vote counts and percentages
- Color-coded gradients
- Responsive design

### Transaction Feedback
- Status messages
- Loading indicators
- Success/error notifications
- Auto-dismiss after 3 seconds

## 🌐 Network Information

**Sepolia Testnet:**
- Chain ID: 11155111
- RPC URL: https://sepolia.infura.io/v3/YOUR-PROJECT-ID
- Block Explorer: https://sepolia.etherscan.io/

## 💡 Benefits of Blockchain Voting

### Transparency
- All votes recorded on public blockchain
- Anyone can verify results
- No hidden manipulation possible

### Immutability
- Votes cannot be changed after submission
- Permanent record of all voting activity
- Tamper-proof results

### Decentralization
- No central authority controls votes
- Distributed across thousands of nodes
- Resistant to censorship

### Verifiability
- Check your vote on Etherscan
- Verify contract code
- Audit all transactions

## 🐛 Troubleshooting

### "Please install MetaMask"
- Install MetaMask browser extension
- Refresh the page

### "Please switch to Sepolia testnet"
- Open MetaMask
- Click network dropdown
- Select "Sepolia test network"

### "Insufficient funds"
- Get free test ETH from faucets (see Prerequisites)
- Wait a few minutes for faucet transaction

### "Transaction failed"
- Check you have enough Sepolia ETH for gas
- Ensure you haven't already voted on this poll
- Try increasing gas limit in MetaMask

### Contract not responding
- Verify contract address is correct in `page.tsx`
- Check contract is deployed on Sepolia
- View contract on Sepolia Etherscan

## 🔗 Useful Links

- [MetaMask](https://metamask.io/) - Web3 wallet
- [Remix IDE](https://remix.ethereum.org/) - Smart contract IDE
- [Sepolia Faucet](https://sepoliafaucet.com/) - Get test ETH
- [Sepolia Etherscan](https://sepolia.etherscan.io/) - Block explorer
- [ethers.js Docs](https://docs.ethers.org/) - Web3 library

## 📝 Development

### Install Dependencies
```bash
pnpm install
```

### Run Development Server
```bash
pnpm dev
```

### Build for Production
```bash
pnpm build
```

## 🎯 Future Enhancements

Potential features to add:
- Poll expiration dates
- Weighted voting
- Delegate voting
- Poll categories/tags
- Search and filter polls
- User profiles
- Poll comments
- Multi-chain support
- IPFS integration for poll metadata

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this dApp!

---

**Built with ❤️ using React, ethers.js, and Solidity**

