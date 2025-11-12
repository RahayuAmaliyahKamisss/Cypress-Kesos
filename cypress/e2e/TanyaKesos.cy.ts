describe('Cari LKS / Pakar', () =>{
    beforeEach(() => {
    cy.viewport(1440, 900);
    cy.visit('/');
    cy.contains('Tanya Kesos').click()
  });
  it('', ()=>{
    cy.get('.blog-list-view-template').should('be.visible').within(()=>{
        cy.get('article, .elementor-post, .grid-item, .post-item')
        .should('have.length.greaterThan', 0);
    })
  })
});