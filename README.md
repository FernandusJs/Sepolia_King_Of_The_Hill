
# 👑 King's Crown Tribute Contract

A decentralized "King of the Hill" game where users compete to hold the title of the King. To take the crown, a user must send a tribute (Sepolia ETH) that is at least **20% higher** than the current tribute. The previous King automatically receives the former pot of funds.

### 🎯 Core Logic

The game enforces an ever-increasing tribute:

$$
\text{Required Tribute} = \lceil \text{Current Tribute} \times 1.20 \rceil
$$

| Action | Result |
| :--- | :--- |
| **Deployment** | Deployer becomes the initial King and sets the starting `currentTribute` (e.g., 0.01 ETH). |
| **`takeTheCrown()`** | If the incoming value is sufficient, the caller becomes the new King, and the old King receives the prior `currentTribute`. |



[Image of King of the Hill smart contract logic flow]


---

## 🛠️ Project Setup and Installation

### Prerequisites

* **Node.js** (LTS version)
* **npm**
* An Ethereum wallet (like MetaMask) funded with **Sepolia ETH**.
* API keys (Alchemy/Infura for RPC, Etherscan for verification).

### Installation Steps

1.  **Clone the Project & Install Dependencies:**

    ```bash
    # Assuming your files are already in a directory named 'kings-crown-tribute'
    cd kings-crown-tribute
    npm install
    ```

2.  **Configuration:**

    Create a file named **`.env`** in your root directory based on the example and fill in your keys.

    ```text
    # Sepolia RPC URL (e.g., from Alchemy)
    SEPOLIA_RPC_URL=[https://eth-sepolia.g.alchemy.com/...)...

    # Your wallet private eth key
    PRIVATE_KEY=your_full_key

    # Etherscan API key for contract verification
    ETHERSCAN_API_KEY=your_etherscan_api_key
    ```

---

## 🚀 Deployment and Testing

The project uses Hardhat scripts defined in `package.json`.

### 1. Compile Contracts

```bash
npm run compile
````

### 2\. Run Tests

Ensure all logic (especially the 20% increase and payout) is correct:

```bash
npm test
```

### 3\. Deploy to Sepolia Testnet

This command deploys the contract and sends the initial **0.01 ETH** tribute.

```bash
npm run deploy
```

> 📝 **Note:** The deployment script (`scripts/deploy.js`) automatically waits for confirmations and attempts to verify the contract on Etherscan using your `ETHERSCAN_API_KEY`.

-----

## 🤝 Contract Interaction

### Contract Address on Sepolia:

> **0x6A266a41e5Cd69f9a53Bc5cb0A731ff3410c60ef**
> [Link to Etherscan](https://sepolia.etherscan.io/address/0x6a266a41e5cd69f9a53bc5cb0a731ff3410c60ef#code)

### Viewing Status (Read Contract)

You can query the contract using the **Read Contract** tab on Etherscan:

| Variable/Function | Type | Purpose |
| :--- | :--- | :--- |
| `currentKing` | `address` | The address currently holding the title. |
| `currentTribute` | `uint256` | The ETH amount (in Wei) the King paid. |
| `viewNextTribute()` | `public view` | Returns minimum ETH (in Wei) required to claim the crown. |

### Claiming the Crown (Write Contract)

To become the new King, a separate wallet must call the `takeTheCrown()` function and send a value greater than or equal to `viewNextTribute()`.

1.  Go to the contract's page on Etherscan and navigate to the **Write Contract** tab.
2.  Connect your wallet (must be a different address than the `currentKing`).
3.  Execute the `takeTheCrown()` function.
4.  Specify the required ETH value (in ETH) in the **"Value"** field.

The previous King will receive the last `currentTribute` automatically.

-----

## 📜 Contract Details

  * **Solidity Version:** `0.8.20`
  * **License:** MIT
