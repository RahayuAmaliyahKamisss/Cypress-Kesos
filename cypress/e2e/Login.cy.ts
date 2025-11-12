describe('Cari LKS / Pakar', () =>{
    it('login', ()=>{
    cy.viewport(1440, 900);
    cy.visit('/');
    cy.get('.dc-loginbtn').click()
    })
  });