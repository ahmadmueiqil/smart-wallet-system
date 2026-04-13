package com.smartwallet.service;


import com.smartwallet.dto.TransferRequest;
import com.smartwallet.entity.Transaction;
import com.smartwallet.entity.User;
import com.smartwallet.entity.Wallet;
import com.smartwallet.exception.UserNotFoundException;
import com.smartwallet.exception.WalletNotFoundException;
import com.smartwallet.repositrory.TransactionRepository;
import com.smartwallet.repositrory.UserRepository;
import com.smartwallet.repositrory.WalletRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class TransactionService {


    private final WalletRepository walletRepository;
    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    public TransactionService(WalletRepository walletRepository,
                              TransactionRepository transactionRepository,
                              UserRepository userRepository
                              ){
        this.walletRepository = walletRepository;
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
    }



    @Transactional
    public void trasfer(String email,TransferRequest transferRequest){

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        //get Wallets
        Wallet from = walletRepository.findByUserId(user.getId())
                .orElseThrow(() -> new WalletNotFoundException("Sender Wallet Is Not Found"));

        Wallet to = walletRepository.findById(transferRequest.getToWalletId())
                .orElseThrow(() -> new WalletNotFoundException("Recevier Wallet id Not Found"));

        //validation
        if (from.getBalance().compareTo(transferRequest.getAmount()) <= 0){
            throw new RuntimeException("Insufficient balance");
        }

        //update balances
        from.setBalance(from.getBalance().subtract(transferRequest.getAmount()));
        to.setBalance(to.getBalance().add(transferRequest.getAmount()));

        //create transaction
        Transaction transaction = new Transaction();
        transaction.setAmount(transferRequest.getAmount());
        transaction.setFromWallet(from);
        transaction.setToWallet(to);
        transaction.setStatus(Transaction.TransactionStatus.SUCCESS);

        //save
        transactionRepository.save(transaction);
    }


    public List<Transaction> getAllTransactions(Long walletId){

        return transactionRepository.getAllTransactions(walletId);
    }

}
