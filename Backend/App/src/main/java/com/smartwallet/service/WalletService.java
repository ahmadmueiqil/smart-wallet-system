package com.smartwallet.service;
import com.smartwallet.entity.User;
import com.smartwallet.entity.Wallet;
import com.smartwallet.exception.UserNotFoundException;
import com.smartwallet.exception.WalletNotFoundException;
import com.smartwallet.repositrory.UserRepository;
import com.smartwallet.repositrory.WalletRepository;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.nio.file.WatchService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class WalletService {

    private final WalletRepository walletRepository;
    private final UserRepository userRepository;
    private final Logger logger = LoggerFactory.getLogger(WalletService.class);

    public WalletService(WalletRepository walletRepository,
                        UserRepository userRepository){
        this.walletRepository = walletRepository;
        this.userRepository = userRepository;
    }

    //create wallet
    public Wallet createWallet(Long userId){

        logger.info("Creating Wallet for userId {}", userId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> {
                    logger.info("User Not Found : userId= {}", userId);
                    return new UserNotFoundException("User Not Found");});


        Wallet wallet = new Wallet();
        wallet.setUser(user);
        wallet.setBalance(BigDecimal.ZERO);

        Wallet wallet1 = walletRepository.save(wallet);
        logger.info("Wallet With id {} for userId {} created Successfuly" ,wallet1.getId(), userId);

        return wallet1;
    }


    //Deposit
    public Wallet deposit(Long walletId ,BigDecimal amount){

        logger.info("Starting Deposit Wallet Id : {} amount {}",walletId, amount);

        Wallet wallet = walletRepository.findById(walletId)
                .orElseThrow(() -> {
                    logger.info("Wallet {} Not Found", walletId);
                    return new WalletNotFoundException("Wallet Not Found");
                });

        if (amount.compareTo(BigDecimal.ZERO) <= 0){
            throw new RuntimeException("Ammount must be greater than zero");
        }

        wallet.setBalance(wallet.getBalance().add(amount));

        logger.info("Deposit Successful: walletId {}, newBalance : {} ",walletId, wallet.getBalance());

        return walletRepository.save(wallet);
    }

    public Wallet getWalletById(Long id) {

        return walletRepository.findById(id)
                .orElseThrow(() -> new WalletNotFoundException("Wallet Not Found"));
    }

    public Wallet getWalletByUserEmail(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User Not Found"));

        Wallet wallet = walletRepository.findByUserId(user.getId())
                .orElseThrow(() -> new WalletNotFoundException("Wallet Not Found"));

        return wallet;
    }
}
