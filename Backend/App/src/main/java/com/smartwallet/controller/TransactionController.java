package com.smartwallet.controller;


import com.smartwallet.dto.ApiResponse;
import com.smartwallet.dto.TransferRequest;
import com.smartwallet.entity.Transaction;
import com.smartwallet.entity.Wallet;
import com.smartwallet.service.TransactionService;
import com.smartwallet.service.WalletService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@Tag(name = "Transaction" , description = "Transactions Operations")
@RestController
@RequestMapping("/transactions")
public class TransactionController {

    private final TransactionService transactionService;
    private final WalletService walletService;

    public TransactionController(TransactionService transactionService,
                                 WalletService walletService){
        this.transactionService = transactionService;
        this.walletService = walletService;
    }

    @Operation(summary = "Transfer Money From Wallet To Wallet")
    @PostMapping("/transfer")
    public ResponseEntity<ApiResponse<Object>> transfer(@RequestBody TransferRequest transferRequest,
                                                Authentication authentication){
        String email = authentication.getName();

        transactionService.trasfer(email,transferRequest);

        return ResponseEntity.ok(
                new ApiResponse<>(true,
                        null,
                        "Transfer Successful")
        );
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Transaction>>> getAllTransactions(Authentication authentication){
        Long walletId = walletService.getWalletByUserEmail(authentication.getName()).getId();

        List<Transaction> transactionList = transactionService.getAllTransactions(walletId);

        return ResponseEntity.ok(
                new ApiResponse<>(true,
                        transactionList,
                        "Transactions Fetched")
        );
    }


}
