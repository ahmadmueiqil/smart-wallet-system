package com.smartwallet.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class ErrorRespose {

    private String message;
    private int status;
    private LocalDateTime timeStamp;
}
