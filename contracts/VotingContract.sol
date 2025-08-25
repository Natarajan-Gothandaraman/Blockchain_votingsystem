pragma solidity >=0.8.0;

// SPDX-License-Identifier: UNLICENSED

contract VotingContract {

    // Contract's Owner address
    address public owner;

    // Candidate structure
    struct Candidate {
        uint id;
        string name;
        uint age;
        string candidateId;
        uint voteCount;
    }

    // Store candidates by index
    mapping(uint => Candidate) public candidates;
    uint public candidatesCount;

    // Voters list (hashes for privacy)
    mapping(address => bool) public voters;

    constructor() {
        owner = msg.sender;
        candidatesCount = 0;
    }

    // ✅ Add new candidate
    function addCandidate(
        string memory _name,
        uint _age,
        string memory _candidateId
    ) public {
        candidatesCount++;
        candidates[candidatesCount] = Candidate(
            candidatesCount,
            _name,
            _age,
            _candidateId,
            0
        );
    }

    // ✅ Vote for a candidate
    function vote(uint _candidateId) public {
        require(!voters[msg.sender], "You have already voted!");
        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate");

        voters[msg.sender] = true;
        candidates[_candidateId].voteCount++;
    }

    // ✅ Get candidate details
    function getCandidate(uint _id) public view returns (
        uint,
        string memory,
        uint,
        string memory,
        uint
    ) {
        Candidate memory c = candidates[_id];
        return (c.id, c.name, c.age, c.candidateId, c.voteCount);
    }
}