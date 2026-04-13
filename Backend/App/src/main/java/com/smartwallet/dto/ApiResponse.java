package com.smartwallet.dto;


import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ApiResponse<T> {

    private boolean success;
    private String message;
    private T data;
    private LocalDateTime timeStamp;


    public ApiResponse(boolean success,
                       T data,
                       String message){
        this.message = message;
        this.data = data;
        this.success = success;
        this.timeStamp = LocalDateTime.now();
    }
}
