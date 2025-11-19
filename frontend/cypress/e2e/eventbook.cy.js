describe('Book Event UI Simulation', () => {
  const customerId = 4; 

  beforeEach(() => {
    cy.visit(`http://localhost:3000/book-event/${customerId}`, {
      onBeforeLoad(win) {
        win.localStorage.setItem('customerId', customerId);
      },
    });
  });

  it('should allow a customer to book an event via UI', () => {
    cy.get('input[placeholder="Event Name"]').should('be.visible').type('Cypress Test Event');
    cy.get('input[placeholder="Number of People"]').should('be.visible').type('50');
    cy.get('input[type="date"]').first().should('be.visible').type('2025-11-10');
    cy.get('input[type="date"]').last().should('be.visible').type('2025-11-11');
    cy.get('textarea[placeholder="Description"]').should('be.visible').type('This is a test event booked via Cypress UI.');

    cy.get('input[name="venueId"]').first().should('exist').check();
    
    cy.contains('Want to assign organizer manually?').find('input[type="checkbox"]').check();

    cy.get('input[placeholder="Account Name"]').should('be.visible').type('Test Account');
    cy.get('input[placeholder="Account Password"]').should('be.visible').type('password123');

    cy.get('input[type="checkbox"]').last().check({ force: true });

    // Click submit
    cy.get('button[type="submit"]').click();

    // ✅ Wait for alert and confirm booking message
    cy.on('window:alert', (text) => {
      expect(text).to.contain('Event booked successfully!');
    });

    // ✅ Wait for navigation to finish
    cy.url({ timeout: 15000 }).should('include', '/BookingResponse');
  });
});
