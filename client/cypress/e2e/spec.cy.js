describe('My Portfolio Application', () => {

  it('should display the portfolio homepage', () => {
    cy.visit('/');
    cy.contains('Welcome to My Portfolio').should('be.visible');
    cy.screenshot('01-portfolio-homepage');
  });

  it('should navigate to the Sign In page', () => {
    cy.visit('/signin');

    cy.contains('Sign In').should('be.visible');
    cy.get('input[type="email"]').should('be.visible');
    cy.get('input[type="password"]').should('be.visible');

    cy.screenshot('02-signin-page');
  });

  it('should allow users to enter their login details', () => {
    cy.visit('/signin');

    cy.get('input[type="email"]')
      .type('student@example.com')
      .should('have.value', 'student@example.com');

    cy.get('input[type="password"]')
      .type('TestPassword123')
      .should('have.value', 'TestPassword123');

    cy.screenshot('03-login-details');
  });

});