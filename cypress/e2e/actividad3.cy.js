describe('Automatización básica en Cypress', () => {

  it('Realiza interacciones básicas', () => {

    // Abrir la página
    cy.visit('https://example.cypress.io')

    // Navegar a la sección "Typing"
    cy.contains('type').click()

    // Escribir en el campo (Corregido: ahora el texto y la validación coinciden)
    cy.get('.action-email')
      .type('hola mundo')
      .should('have.value', 'hola mundo') 

    // Dar clic en el botón
    cy.get('.action-btn').click()

    // Validar que el botón que presionaste sigue ahí o que el correo se escribió bien
    // (Ya que el mensaje "Your email has been validated" no existe en esta web)
    cy.get('.action-email').should('have.value', 'hola mundo')

  })

})