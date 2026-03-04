//funcionalidade
describe('Login', () => {

    it('Login com sucesso', () => {

        cy.visit('https://www.automationpratice.com.br/login')
        cy.get('#user').type('ruthdasp@gmail.com')
        cy.get('#password').type('123456')
        cy.get('#btnLogin').click()
        cy.get('#swal2-title').should('have.text', 'Login realizado')
          
    })
   
    it('Login com senha errada', () => {

        cy.visit('https://www.automationpratice.com.br/login')
        cy.get('#user').type('ruthdasp@gmail.com')
        cy.get('#password').type('123')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text', 'Senha inválida.')
     
    })
    
    it('Login com email inválido', () => {
        cy.visit('https://www.automationpratice.com.br/login')
        cy.get('#user').type('ruthdaspgmail.com')
        cy.get('#password').type('123456')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text', 'E-mail inválido.')
        
    })

    it('Login com todos os campos vazios', () => {
        cy.visit('https://www.automationpratice.com.br/login')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text', 'E-mail inválido.')
    })
})