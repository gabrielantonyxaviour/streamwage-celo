// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {Script} from "forge-std/Script.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {StreamWageVault} from "../contracts/StreamWageVault.sol";

contract DeployStreamWage is Script {
    // Mento Dollar (USDm) on Celo Sepolia, from current Celo token docs.
    address internal constant CELO_SEPOLIA_USDM = 0xEF4d55D6dE8e8d73232827Cd1e9b2F2dBb45bC80;

    function run() external returns (StreamWageVault vault) {
        uint256 deployerKey = vm.envUint("CELO_DEPLOYER_PRIVATE_KEY");
        address owner = vm.addr(deployerKey);
        address stablecoin = vm.envOr("STABLECOIN_ADDRESS", CELO_SEPOLIA_USDM);

        vm.startBroadcast(deployerKey);
        vault = new StreamWageVault(IERC20(stablecoin), owner);
        vm.stopBroadcast();
    }
}
