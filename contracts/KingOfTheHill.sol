// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title KingOfTheHill
 * @dev A decentralized "King of the Hill" game where users compete for the crown
 * Each new king must pay 20% more than the previous tribute
 */
contract KingOfTheHill {
    address public currentKing;
    uint256 public currentTribute;
    
    event NewKing(address indexed newKing, uint256 tribute, address indexed previousKing);
    
    /**
     * @dev Initialize the contract with the deployer as the first king
     */
    constructor() payable {
        require(msg.value > 0, "Initial tribute required");
        currentKing = msg.sender;
        currentTribute = msg.value;
        emit NewKing(msg.sender, msg.value, address(0));
    }
    
    /**
     * @dev Take the crown by sending at least 20% more than current tribute
     * Automatically sends the current pot to the previous king
     */
    function takeTheCrown() external payable {
        uint256 requiredTribute = viewNextTribute();
        require(msg.value >= requiredTribute, "Tribute too low");
        require(msg.sender != currentKing, "You are already the king");
        
        address previousKing = currentKing;
        uint256 payoutAmount = currentTribute;
        
        // Update state before external call (checks-effects-interactions pattern)
        currentKing = msg.sender;
        currentTribute = msg.value;
        
        // Send funds to previous king
        (bool success, ) = previousKing.call{value: payoutAmount}("");
        require(success, "Transfer to previous king failed");
        
        emit NewKing(msg.sender, msg.value, previousKing);
    }
    
    /**
     * @dev Calculate the minimum tribute required to become the next king
     * @return The minimum ETH amount in Wei (currentTribute * 1.2)
     */
    function viewNextTribute() public view returns (uint256) {
        return (currentTribute * 120) / 100;
    }
    
    /**
     * @dev View current contract balance
     */
    function getBalance() public view returns (uint256) {
        return address(this).balance;
    }
}