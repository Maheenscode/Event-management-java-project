describe('Customer Signup', () => {
    it('should allow a new customer to sign up (real backend)', () => {
      // 1️⃣ Visit your frontend app
      cy.visit('http://localhost:3000')
  
      // 2️⃣ Select customer role
      cy.get('select.role-dropdown').select('customer')
  
      // 3️⃣ Click Signup button
      cy.contains('Signup').click()
  
      // 4️⃣ Fill the signup form
      cy.get('input[placeholder="Username"]').type('Maheen Fatima')
      cy.get('input[placeholder="Email"]').type(`maheen${Date.now()}@test.com`)
      cy.get('input[placeholder="Password"]').type('12345')
  
      cy.get('button[type="submit"]').click()
cy.wait(2000)
cy.url().then(url => {
  cy.log('Current URL is: ' + url)
})
cy.url({ timeout: 10000 }).should('include', '/home')


    })
  })
  