// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @notice Local/fallback stablecoin used only for tests and blocked demos.
contract MockCUSD is ERC20 {
    constructor() ERC20("Mock StreamWage Dollar", "mSWD") {}

    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}
