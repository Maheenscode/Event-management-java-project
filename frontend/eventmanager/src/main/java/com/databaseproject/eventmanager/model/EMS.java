package com.databaseproject.eventmanager.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
@Entity
public class EMS {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private double taxRate;
    private double invitationCardPrice;
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public double getTaxRate() {
        return taxRate;
    }

    public void setTaxRate(double taxRate) {
        this.taxRate = taxRate;
    }

    public double getInvitationCardPrice() {
        return this.invitationCardPrice;
    }

    public void setInvitationCardPrice(double invitationCardPrice) {
        this.invitationCardPrice = invitationCardPrice;
    }
}
