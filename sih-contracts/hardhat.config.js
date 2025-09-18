require('dotenv').config();
require('@nomicfoundation/hardhat-toolbox');

const { POLYGON_RPC, PRIVATE_KEY } = process.env;

module.exports = {
  solidity: '0.8.24',
  networks: {
    hardhat: {},
    mumbai: {
      url: POLYGON_RPC || 'https://rpc-mumbai.maticvigil.com',
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : []
    }
  }
};


