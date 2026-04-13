package com.smartwallet.entity;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "Users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "user-seq")
    @SequenceGenerator(
            name = "user-seq",
            sequenceName = "user_sequence",
            allocationSize = 1
    )
    private Long id;

    private String name;
    @Column(unique = true)
    private String email;
    private String password;
    private LocalDateTime createdAt;

}
