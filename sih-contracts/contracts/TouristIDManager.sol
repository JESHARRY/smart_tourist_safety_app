// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract TouristIDManager is Ownable {
    using Counters for Counters.Counter;

    struct TouristID {
        uint256 id;
        address wallet;
        bytes32 kycHash;
        string itineraryURI;
        uint256 validUntil;
    }

    Counters.Counter private _idCounter;
    mapping(uint256 => TouristID) private _tourists;

    event TouristMinted(uint256 indexed id, address indexed wallet, uint256 validUntil);

    constructor() Ownable(msg.sender) {}

    function mintTourist(
        address wallet,
        bytes32 kycHash,
        string calldata itineraryURI,
        uint256 validUntil
    ) external onlyOwner returns (uint256 id) {
        _idCounter.increment();
        id = _idCounter.current();
        _tourists[id] = TouristID({
            id: id,
            wallet: wallet,
            kycHash: kycHash,
            itineraryURI: itineraryURI,
            validUntil: validUntil
        });
        emit TouristMinted(id, wallet, validUntil);
    }

    function verifyTourist(uint256 id)
        external
        view
        returns (
            address wallet,
            bytes32 kycHash,
            string memory itineraryURI,
            uint256 validUntil,
            bool validNow
        )
    {
        TouristID memory t = _tourists[id];
        wallet = t.wallet;
        kycHash = t.kycHash;
        itineraryURI = t.itineraryURI;
        validUntil = t.validUntil;
        validNow = (t.validUntil != 0 && block.timestamp <= t.validUntil);
    }
}


