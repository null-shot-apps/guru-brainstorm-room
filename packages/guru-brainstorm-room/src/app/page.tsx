'use client';

import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

// Replace with your deployed contract address
const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS_HERE";

// Contract ABI
const CONTRACT_ABI = [
  "function createPoll(string memory _title, string[] memory _options) public",
  "function vote(uint256 _pollId, uint256 _optionIndex) public",
  "function getPoll(uint256 _pollId) public view returns (uint256 id, string memory title, string[] memory options, uint256[] memory voteCounts, address creator, uint256 createdAt, bool active)",
  "function hasUserVoted(uint256 _pollId, address _voter) public view returns (bool)",
  "function getTotalPolls() public view returns (uint256)",
  "event PollCreated(uint256 indexed pollId, string title, address indexed creator)",
  "event VoteCast(uint256 indexed pollId, address indexed voter, uint256 optionIndex)"
];

interface Poll {
  id: number;
  title: string;
  options: string[];
  voteCounts: number[];
  creator: string;
  createdAt: number;
  active: boolean;
  hasVoted: boolean;
}

export default function VotingDApp() {
  const [account, setAccount] = useState<string>('');
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [contract, setContract] = useState<ethers.Contract | null>(null);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(false);
  const [txStatus, setTxStatus] = useState<string>('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPollTitle, setNewPollTitle] = useState('');
  const [newPollOptions, setNewPollOptions] = useState(['', '']);

  // Connect wallet
  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert('Please install MetaMask!');
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      const network = await provider.getNetwork();

      if (network.chainId !== BigInt(11155111)) {
        alert('Please switch to Sepolia testnet!');
        return;
      }

      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      setProvider(provider);
      setAccount(accounts[0]);
      setContract(contract);
      
      await loadPolls(contract, accounts[0]);
    } catch (error) {
      console.error('Error connecting wallet:', error);
      setTxStatus('Failed to connect wallet');
    }
  };

  // Load all polls
  const loadPolls = async (contractInstance: ethers.Contract, userAddress: string) => {
    try {
      setLoading(true);
      const totalPolls = await contractInstance.getTotalPolls();
      const pollsData: Poll[] = [];

      for (let i = 0; i < Number(totalPolls); i++) {
        const pollData = await contractInstance.getPoll(i);
        const hasVoted = await contractInstance.hasUserVoted(i, userAddress);
        
        pollsData.push({
          id: Number(pollData[0]),
          title: pollData[1],
          options: pollData[2],
          voteCounts: pollData[3].map((count: bigint) => Number(count)),
          creator: pollData[4],
          createdAt: Number(pollData[5]),
          active: pollData[6],
          hasVoted
        });
      }

      setPolls(pollsData.reverse()); // Show newest first
    } catch (error) {
      console.error('Error loading polls:', error);
    } finally {
      setLoading(false);
    }
  };

  // Create new poll
  const createPoll = async () => {
    if (!contract || !newPollTitle.trim()) {
      setTxStatus('Please enter a poll title');
      return;
    }

    const validOptions = newPollOptions.filter(opt => opt.trim() !== '');
    if (validOptions.length < 2 || validOptions.length > 3) {
      setTxStatus('Please provide 2-3 options');
      return;
    }

    try {
      setLoading(true);
      setTxStatus('Creating poll...');
      
      const tx = await contract.createPoll(newPollTitle, validOptions);
      setTxStatus('Transaction submitted. Waiting for confirmation...');
      
      await tx.wait();
      setTxStatus('Poll created successfully!');
      
      // Reset form
      setNewPollTitle('');
      setNewPollOptions(['', '']);
      setShowCreateForm(false);
      
      // Reload polls
      await loadPolls(contract, account);
      
      setTimeout(() => setTxStatus(''), 3000);
    } catch (error: any) {
      console.error('Error creating poll:', error);
      setTxStatus(`Error: ${error.message || 'Failed to create poll'}`);
    } finally {
      setLoading(false);
    }
  };

  // Cast vote
  const castVote = async (pollId: number, optionIndex: number) => {
    if (!contract) return;

    try {
      setLoading(true);
      setTxStatus('Submitting vote...');
      
      const tx = await contract.vote(pollId, optionIndex);
      setTxStatus('Transaction submitted. Waiting for confirmation...');
      
      await tx.wait();
      setTxStatus('Vote cast successfully!');
      
      // Reload polls
      await loadPolls(contract, account);
      
      setTimeout(() => setTxStatus(''), 3000);
    } catch (error: any) {
      console.error('Error voting:', error);
      setTxStatus(`Error: ${error.message || 'Failed to cast vote'}`);
    } finally {
      setLoading(false);
    }
  };

  // Calculate percentage
  const getPercentage = (votes: number, total: number) => {
    if (total === 0) return 0;
    return ((votes / total) * 100).toFixed(1);
  };

  // Add third option field
  const addOptionField = () => {
    if (newPollOptions.length < 3) {
      setNewPollOptions([...newPollOptions, '']);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Decentralized Voting dApp
          </h1>
          <p className="text-gray-300 text-lg">
            Transparent • Immutable • On-Chain
          </p>
        </header>

        {/* Wallet Connection */}
        {!account ? (
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 border border-white/20">
              <div className="mb-6">
                <svg className="w-20 h-20 mx-auto text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold mb-4">Connect Your Wallet</h2>
              <p className="text-gray-300 mb-6">Connect MetaMask to start voting on Sepolia testnet</p>
              <button
                onClick={connectWallet}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-8 rounded-xl transition-all transform hover:scale-105"
              >
                Connect MetaMask
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Connected Account */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 mb-8 border border-white/20 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-300">Connected Account</p>
                <p className="font-mono text-sm">{account.slice(0, 6)}...{account.slice(-4)}</p>
              </div>
              <button
                onClick={() => setShowCreateForm(!showCreateForm)}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition-all"
              >
                {showCreateForm ? 'Cancel' : '+ Create Poll'}
              </button>
            </div>

            {/* Transaction Status */}
            {txStatus && (
              <div className={`mb-6 p-4 rounded-xl ${
                txStatus.includes('Error') || txStatus.includes('Failed') 
                  ? 'bg-red-500/20 border border-red-500/50' 
                  : 'bg-green-500/20 border border-green-500/50'
              }`}>
                <p className="text-center">{txStatus}</p>
              </div>
            )}

            {/* Create Poll Form */}
            {showCreateForm && (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white/20">
                <h3 className="text-2xl font-semibold mb-4">Create New Poll</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Poll Question</label>
                    <input
                      type="text"
                      value={newPollTitle}
                      onChange={(e) => setNewPollTitle(e.target.value)}
                      placeholder="What's your question?"
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  
                  {newPollOptions.map((option, index) => (
                    <div key={index}>
                      <label className="block text-sm font-medium mb-2">Option {index + 1}</label>
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => {
                          const updated = [...newPollOptions];
                          updated[index] = e.target.value;
                          setNewPollOptions(updated);
                        }}
                        placeholder={`Option ${index + 1}`}
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  ))}

                  {newPollOptions.length < 3 && (
                    <button
                      onClick={addOptionField}
                      className="text-purple-400 hover:text-purple-300 text-sm font-medium"
                    >
                      + Add third option
                    </button>
                  )}

                  <button
                    onClick={createPoll}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all"
                  >
                    {loading ? 'Creating...' : 'Create Poll'}
                  </button>
                </div>
              </div>
            )}

            {/* Polls List */}
            <div className="space-y-6">
              {loading && polls.length === 0 ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
                  <p className="mt-4 text-gray-300">Loading polls...</p>
                </div>
              ) : polls.length === 0 ? (
                <div className="text-center py-12 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20">
                  <p className="text-gray-300 text-lg">No polls yet. Create the first one!</p>
                </div>
              ) : (
                polls.map((poll) => {
                  const totalVotes = poll.voteCounts.reduce((a, b) => a + b, 0);
                  
                  return (
                    <div key={poll.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                      <div className="mb-4">
                        <h3 className="text-2xl font-semibold mb-2">{poll.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-300">
                          <span>Poll #{poll.id}</span>
                          <span>•</span>
                          <span>{totalVotes} votes</span>
                          {poll.hasVoted && (
                            <>
                              <span>•</span>
                              <span className="text-green-400 font-medium">✓ You voted</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="space-y-3">
                        {poll.options.map((option, index) => {
                          const votes = poll.voteCounts[index];
                          const percentage = getPercentage(votes, totalVotes);
                          
                          return (
                            <div key={index}>
                              <button
                                onClick={() => castVote(poll.id, index)}
                                disabled={poll.hasVoted || loading}
                                className={`w-full text-left p-4 rounded-xl transition-all ${
                                  poll.hasVoted
                                    ? 'bg-white/5 cursor-not-allowed'
                                    : 'bg-white/10 hover:bg-white/20 cursor-pointer border-2 border-transparent hover:border-purple-400'
                                }`}
                              >
                                <div className="flex justify-between items-center mb-2">
                                  <span className="font-medium">{option}</span>
                                  <span className="text-sm text-gray-300">{votes} votes ({percentage}%)</span>
                                </div>
                                
                                {/* Progress Bar */}
                                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                                  <div
                                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-500"
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                              </button>
                            </div>
                          );
                        })}
                      </div>

                      {!poll.hasVoted && (
                        <p className="mt-4 text-sm text-gray-400 text-center">
                          Click an option to cast your vote
                        </p>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-400 text-sm">
          <p>Powered by Ethereum Sepolia Testnet</p>
          <p className="mt-2">Contract: {CONTRACT_ADDRESS.slice(0, 6)}...{CONTRACT_ADDRESS.slice(-4)}</p>
        </footer>
      </div>
    </div>
  );
}


