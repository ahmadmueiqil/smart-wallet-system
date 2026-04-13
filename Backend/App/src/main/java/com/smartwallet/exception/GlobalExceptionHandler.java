package com.smartwallet.exception;


import com.smartwallet.dto.ApiResponse;
import org.springframework.http.HttpStatus;

import com.smartwallet.dto.ErrorRespose;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(WalletNotFoundException.class)
    public ResponseEntity<ApiResponse<Object>> handlWalletNotFoundException(WalletNotFoundException ex){


        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                new ApiResponse<>(false,
                        null
                        ,ex.getMessage())
        );

    }

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<ApiResponse<Object>> handleUserNotFound(UserNotFoundException ex){

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(
                        new ApiResponse<>(false,
                                null,
                                ex.getMessage())
                );
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<ApiResponse<Object>> handleGeneral(RuntimeException ex){

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(
                        new ApiResponse<>(false,
                                null,
                                ex.getMessage())
                );
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Object>> handleValidation(MethodArgumentNotValidException ex){

        String message = ex.getBindingResult()
                .getFieldErrors()
                .stream()
                .findFirst()
                .map(erorr -> erorr.getDefaultMessage())
                .orElse("Validation Error");


        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(
                        new ApiResponse<>(false,
                                null,
                                message)
                );
    }

}
