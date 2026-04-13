package com.smartwallet.entity;


import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Data
public class Transaction {


    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "trans-seq")
    @SequenceGenerator(
            name = "trans-seq",
            sequenceName = "transaction_sequence",
            allocationSize = 1
    )
    private Long id;

    @Column(nullable = false)
    private BigDecimal amount;

    @ManyToOne
    @JoinColumn(name = "from_wallet_id", nullable = false)
    private Wallet fromWallet;

    @ManyToOne
    @JoinColumn(name = "to_wallet_id", nullable = false)
    private Wallet toWallet;

    @Enumerated(EnumType.STRING)
    private TransactionStatus status;
    private LocalDateTime createdAt;


    public enum TransactionStatus{
        SUCCESS,
        FAILED
    }

    @PrePersist
    public void prePersist(){
        this.createdAt = LocalDateTime.now();
    }
}
