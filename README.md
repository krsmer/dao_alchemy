# DAO Application

A small voting board on Ethereum. Anyone can write a proposal, each wallet can vote on it once, and voting closes after seven days.

Live: https://dao-alchemy.vercel.app

When no contract is deployed at the configured address, the site opens as a clearly labelled demo board that runs only in the browser tab. Connecting a wallet is turned off there, and the page says so.

## 🎯 Features

- ✅ MetaMask wallet connection
- ✅ Poll/Proposal creation
- ✅ Voting on proposals
- ✅ Transparent recording on blockchain
- ✅ 7-day voting period

## 🛠️ Technology Stack

- **Frontend**: Next.js 16 + TypeScript + React 19
- **Smart Contracts**: Solidity 0.8.20
- **Development Framework**: Hardhat
- **Web3 Library**: ethers.js v6
- **Blockchain**:  Ethereum (Sepolia Testnet)

## 📁 Project Structure

```
alchemy_finalproject/
├── contracts/          # Solidity smart contracts
│   └── DAO. sol        # Main DAO contract
├── scripts/           # Deployment scripts
│   ├── deploy.js       # Contract deployment
│   └── deploy-with-metamask.js  # Sepolia deployment from MetaMask
├── test/              # Smart contract tests
│   └── DAO.test.js    # DAO tests
├── frontend/          # Next. js application
│   ├── src/
│   │   ├── app/       # Next.js App Router
│   │   ├── components/# React components
│   │   └── lib/       # Contract, wallet and demo board access
├── hardhat.config. js  # Hardhat configuration
└── package.json       # Project dependencies
```

## 🚀 Installation

### 1. Install Dependencies

In the root directory:

```bash
npm install
```

For the frontend:

```bash
cd frontend
npm install
cd ..
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit the `.env` file:

```env
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR-API-KEY
PRIVATE_KEY=your-private-key-here
```

> ⚠️ **Warning**: Never commit the `.env` file to git!

### 3.  Compile the Smart Contract

```bash
npm run compile
```

### 4. Run Tests

```bash
npm test
```

### 5. Deploy the Smart Contract

Deploy to local Hardhat network:

```bash
npx hardhat node  # In one terminal window
npm run deploy    # In another terminal window
```

Deploy to Sepolia testnet:

```bash
npm run deploy -- --network sepolia
```

Or deploy to Sepolia from MetaMask, without putting a private key in a file:

```bash
npm run deploy:metamask
```

Note the deployed contract address.

### 6. Frontend Configuration

Copy `frontend/.env.local.example` to `frontend/.env.local`:

```bash
cd frontend
cp .env.local.example .env.local
```

Add the deployed contract address:

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourContractAddress
```

### 7. Start the Frontend

```bash
cd frontend
npm run dev
```

The application will run at http://localhost:3000.

On Vercel, set the project's Root Directory to `frontend` and the framework to Next.js.

## 🎮 Usage

1. **MetaMask Setup**
   - Install the MetaMask browser extension
   - Connect to Sepolia testnet
   - Get test ETH: https://sepoliafaucet.com

2. **Connect Wallet**
   - Open the application
   - Click the "Connect Wallet" button
   - Approve in MetaMask

3. **Create Proposal**
   - Go to "Create New Proposal" section
   - Write a description
   - Confirm the transaction

4. **Vote**
   - View active proposals
   - Click on the proposal you want to vote on
   - Confirm the transaction

## 📝 Smart Contract Functions

### `createProposal(string description)`

Creates a new proposal.

- **Parameters**:  Proposal description
- **Returns**:  Proposal ID

### `vote(uint256 proposalId)`

Votes on a proposal.

- **Parameters**: Proposal ID
- **Constraints**: Each address can only vote once

### `getProposal(uint256 proposalId)`

Retrieves proposal details.

- **Returns**: ID, description, vote count, deadline, status, creator

### `hasVoted(uint256 proposalId, address voter)`

Checks if an address has voted. 

## 🧪 Testing

Run all tests:

```bash
npm test
```

Run a specific test file:

```bash
npx hardhat test test/DAO.test.js
```

View test coverage:

```bash
npx hardhat coverage
```

## 🔒 Security

- Never share your private keys
- Don't add the `.env` file to git
- Perform comprehensive tests before deploying to mainnet
- Have the smart contract professionally audited

## 🛣️ Roadmap

- [ ] Token-based voting system
- [ ] Proposal execution mechanism
- [ ] Multi-choice voting
- [ ] Delegation system
- [ ] Time-locked tokens
- [ ] Proposal details with IPFS
- [ ] Mobile responsive design improvements

## 📄 License

MIT License

## 🤝 Contributing

1. Fork it
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push your branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Contact

You can open an issue for your questions.

## 🙏 Acknowledgments

- Alchemy University
- Hardhat Team
- OpenZeppelin
- Ethereum Community
