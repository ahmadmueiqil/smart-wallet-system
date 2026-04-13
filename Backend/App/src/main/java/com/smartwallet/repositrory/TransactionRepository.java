package com.smartwallet.repositrory;

import com.smartwallet.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    @Query(value = "SELECT * FROM transaction WHERE from_wallet_id = :walletId OR to_wallet_id = :walletId", nativeQuery = true)
    List<Transaction> getAllTransactions( Long walletId);
}
