package com.smartwallet.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class DepositRequset {

    @NotNull(message = "Amount is Required")
    @DecimalMin(value = "0.01", message = "Amount mus be greater than 0")
    private BigDecimal amount;
}
