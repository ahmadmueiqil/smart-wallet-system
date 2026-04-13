package com.smartwallet.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class TransferRequest {

    private Long toWalletId;
    private BigDecimal amount;
}
