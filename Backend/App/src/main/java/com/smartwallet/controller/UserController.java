package com.smartwallet.controller;


import com.smartwallet.dto.ApiResponse;
import com.smartwallet.dto.CreateUserRequest;
import com.smartwallet.entity.User;
import com.smartwallet.entity.Wallet;
import com.smartwallet.service.UserService;
import com.smartwallet.service.WalletService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@Tag(name = "User", description = "User Managment")
@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;
    private final WalletService walletService;
    public UserController(UserService userService,
                          WalletService walletService){
        this.userService = userService;
        this.walletService = walletService;
    }

    @Operation(summary = "Create User")
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<User>> createUser(@Valid @RequestBody CreateUserRequest createUserRequest){

        User user = userService.createUser(createUserRequest);
        Wallet wallet =  walletService.createWallet(user.getId());
        walletService.deposit(wallet.getId(), createUserRequest.getInitialBalance());

        return ResponseEntity.status(HttpStatus.CREATED).body(
                new ApiResponse<>(true,
                        user,
                        "User Account Created Successfuly")
        );
    }

}
