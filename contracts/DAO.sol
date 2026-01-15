// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DAO {
    struct Proposal {
        uint256 id;
        string description;
        uint256 voteCount;
        uint256 deadline;
        bool executed;
        address proposer;
        mapping(address => bool) voters;
    }

    uint256 public proposalCount;
    mapping(uint256 => Proposal) public proposals;

    event ProposalCreated(
        uint256 indexed id,
        string description,
        address indexed proposer,
        uint256 deadline
    );

    event Voted(uint256 indexed proposalId, address indexed voter);

    // Voting duration in seconds (e.g., 7 days)
    uint256 public constant VOTING_DURATION = 7 days;

    function createProposal(
        string memory _description
    ) public returns (uint256) {
        proposalCount++;
        Proposal storage newProposal = proposals[proposalCount];
        newProposal.id = proposalCount;
        newProposal.description = _description;
        newProposal.voteCount = 0;
        newProposal.deadline = block.timestamp + VOTING_DURATION;
        newProposal.executed = false;
        newProposal.proposer = msg.sender;

        emit ProposalCreated(
            proposalCount,
            _description,
            msg.sender,
            newProposal.deadline
        );
        return proposalCount;
    }

    function vote(uint256 _proposalId) public {
        Proposal storage proposal = proposals[_proposalId];

        require(
            _proposalId > 0 && _proposalId <= proposalCount,
            "Invalid proposal ID"
        );
        require(block.timestamp < proposal.deadline, "Voting period has ended");
        require(!proposal.voters[msg.sender], "Already voted");

        proposal.voters[msg.sender] = true;
        proposal.voteCount++;

        emit Voted(_proposalId, msg.sender);
    }

    function getProposal(
        uint256 _proposalId
    )
        public
        view
        returns (
            uint256 id,
            string memory description,
            uint256 voteCount,
            uint256 deadline,
            bool executed,
            address proposer
        )
    {
        Proposal storage proposal = proposals[_proposalId];
        return (
            proposal.id,
            proposal.description,
            proposal.voteCount,
            proposal.deadline,
            proposal.executed,
            proposal.proposer
        );
    }

    function hasVoted(
        uint256 _proposalId,
        address _voter
    ) public view returns (bool) {
        return proposals[_proposalId].voters[_voter];
    }
}
