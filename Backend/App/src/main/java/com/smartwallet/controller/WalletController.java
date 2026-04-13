package com.smartwallet.controller;


import com.smartwallet.dto.CreateWalletRequest;
import com.smartwallet.dto.ApiResponse;

import com.smartwallet.dto.DepositRequset;
import com.smartwallet.entity.Wallet;
import com.smartwallet.service.WalletService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@Tag(name = "Wallet", description = "Wallet Operations")
@RestController
@RequestMapping("/wallets")
public class WalletController {

    private final WalletService walletService;

    public WalletController(WalletService walletService){
        this.walletService = walletService;
    }

    @Operation(summary = "Create a Wallet For The User")
    @PostMapping
    public ResponseEntity<ApiResponse<Wallet>> createWallet(@RequestBody CreateWalletRequest request) {


        Wallet wallet = walletService.createWallet(request.getUserId());

        return ResponseEntity.status(HttpStatus.CREATED).body(
                new ApiResponse<>(true,
                        wallet,
                        "Wallet Created Successfuly"
                )
        );

    }

    @Operation(summary = "Deposit amount to  the Wallet")
    @PostMapping("/{id}/deposit")
    public ResponseEntity<ApiResponse<Wallet>> deposit(@PathVariable Long id,
                                                       @Valid @RequestBody DepositRequset requset){

        Wallet wallet = walletService.deposit(id,requset.getAmount());

        return ResponseEntity.ok(
                new ApiResponse<>(true,
                        wallet,
                        "The Amount Is Deposit Successfuly"
                )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Wallet>> getWallet(@PathVariable Long id){
        Wallet wallet = walletService.getWalletById(id);

        return ResponseEntity.ok(
                new ApiResponse<>(true, wallet, "Wallet fetched")
        );
    }


    @GetMapping("/me")
    public ResponseEntity<ApiResponse<Wallet>> getMyWallet(Authentication authentication){

        String email = authentication.getName();

        Wallet wallet = walletService.getWalletByUserEmail(email);

        return ResponseEntity.ok(
                new ApiResponse<>(true,
                        wallet,
                        "Wallet Fetched")
        );
    }


}
