describe('Dashboard', () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.visit('/');
  });

  it('Klik mega menu kategori dari dashboard tanpa redirect', () => {
    cy.get('#menu-item-3227 > a').invoke('removeAttr', 'href');
    cy.get('#menu-item-3227').click();
    cy.get('.mega-menu-wrapper').invoke('text').then((text) => {
      expect(text).to.match(/Kesehatan|Penyakit/i);
    })
    cy.get('.ks-text-blue-600').click()
  });
});