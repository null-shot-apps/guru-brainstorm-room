// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title DecentralizedVoting
 * @dev A simple on-chain voting contract for Sepolia testnet
 * Features:
 * - Anyone can create a poll with up to 3 options
 * - One vote per address per poll
 * - Real-time vote counting
 * - Transparent and immutable voting records
 */
contract DecentralizedVoting {
    
    struct Poll {
        uint256 id;
        string title;
        string[] options;
        uint256[] voteCounts;
        address creator;
        uint256 createdAt;
        bool active;
    }
    
    // Storage
    mapping(uint256 => Poll) public polls;
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    uint256 public pollCount;
    
    // Events
    event PollCreated(uint256 indexed pollId, string title, address indexed creator);
    event VoteCast(uint256 indexed pollId, address indexed voter, uint256 optionIndex);
    
    /**
     * @dev Create a new poll with 2-3 options
     * @param _title The poll question/title
     * @param _options Array of voting options (max 3)
     */
    function createPoll(string memory _title, string[] memory _options) public {
        require(bytes(_title).length > 0, "Title cannot be empty");
        require(_options.length >= 2 && _options.length <= 3, "Must have 2-3 options");
        
        // Validate options are not empty
        for (uint256 i = 0; i < _options.length; i++) {
            require(bytes(_options[i]).length > 0, "Option cannot be empty");
        }
        
        uint256 pollId = pollCount;
        
        // Initialize vote counts to zero
        uint256[] memory voteCounts = new uint256[](_options.length);
        
        polls[pollId] = Poll({
            id: pollId,
            title: _title,
            options: _options,
            voteCounts: voteCounts,
            creator: msg.sender,
            createdAt: block.timestamp,
            active: true
        });
        
        pollCount++;
        
        emit PollCreated(pollId, _title, msg.sender);
    }
    
    /**
     * @dev Cast a vote on a poll
     * @param _pollId The ID of the poll
     * @param _optionIndex The index of the chosen option
     */
    function vote(uint256 _pollId, uint256 _optionIndex) public {
        require(_pollId < pollCount, "Poll does not exist");
        require(polls[_pollId].active, "Poll is not active");
        require(!hasVoted[_pollId][msg.sender], "Already voted on this poll");
        require(_optionIndex < polls[_pollId].options.length, "Invalid option");
        
        hasVoted[_pollId][msg.sender] = true;
        polls[_pollId].voteCounts[_optionIndex]++;
        
        emit VoteCast(_pollId, msg.sender, _optionIndex);
    }
    
    /**
     * @dev Get poll details
     * @param _pollId The ID of the poll
     */
    function getPoll(uint256 _pollId) public view returns (
        uint256 id,
        string memory title,
        string[] memory options,
        uint256[] memory voteCounts,
        address creator,
        uint256 createdAt,
        bool active
    ) {
        require(_pollId < pollCount, "Poll does not exist");
        Poll memory poll = polls[_pollId];
        return (
            poll.id,
            poll.title,
            poll.options,
            poll.voteCounts,
            poll.creator,
            poll.createdAt,
            poll.active
        );
    }
    
    /**
     * @dev Check if an address has voted on a poll
     * @param _pollId The ID of the poll
     * @param _voter The address to check
     */
    function hasUserVoted(uint256 _pollId, address _voter) public view returns (bool) {
        return hasVoted[_pollId][_voter];
    }
    
    /**
     * @dev Get total number of polls
     */
    function getTotalPolls() public view returns (uint256) {
        return pollCount;
    }
}

