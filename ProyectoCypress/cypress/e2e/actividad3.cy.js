describe('Automatización básica en Cypress', () => {

  it('Realiza interacciones básicas', () => {

    // Abrir la página
    cy.visit('https://example.cypress.io')

    // Navegar a la sección "Typing"
    cy.contains('type').click()

    // Escribir en el campo
    cy.get('.action-email')
      .type('hola mundo')
      .should('have.value', 'holamundo')
    // Dar clic en el botón
    cy.get('.action-btn').click()

    // Validar mensaje o texto
    cy.contains('Your email has been validated')
      .should('be.visible')

  })

})