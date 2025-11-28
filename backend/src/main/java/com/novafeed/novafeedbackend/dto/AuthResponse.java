package com.novafeed.novafeedbackend.dto;

public class AuthResponse {

    private String message;
    private String email;
    private String name;

    public AuthResponse(String message, String email, String name) {
        this.message = message;
        this.email = email;
        this.name = name;
    }

    public String getMessage() {
        return message;
    }

    public String getEmail() {
        return email;
    }

    public String getName() {
        return name;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setName(String name) {
        this.name = name;
    }
}
