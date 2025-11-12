// cypress/e2e/Header.cy.ts

function checkHeader() {
  cy.get('.dc-navigationarea.ks-bg-primary').within(() => {
    cy.get('.menu-item').each(($menu) => {
      const id = $menu.attr('id');
      const hasDropdown = $menu.find('.sub-menu, .mega-menu').length > 0;
      cy.wrap($menu).should('be.visible');

      if (hasDropdown && id) {
        cy.wrap($menu).trigger('mouseover');
        cy.get(`#${id} .sub-menu, #${id} .mega-menu`, { timeout: 10000 })
          .should('be.visible')
          .within(() => {
            cy.get('li').should('have.length.at.least', 1);
          });
        cy.get('body').click(0, 0);
      } else {
        cy.wrap($menu)
          .find('a')
          .first()
          .should('have.attr', 'href')
          .and('not.be.empty');
      }
    });
    cy.get('input[type="search"], input[type="text"]').should('exist');
    cy.get('.dc-loginoption > .ks-text-white').should('exist');
  });
}

describe('Header Menu & Megamenu (stabil)', () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.visit('/');
  });

  it('Periksa semua menu: jika ada megamenu pastikan terbuka & ada isinya', () => {
    checkHeader();
    cy.get('.dc-loginbtn').should('exist').click();
    cy.get('.mfp-close, .fa.fa-times, button.close', { timeout: 10000 })
      .should('be.visible')
      .click({ force: true });
  });
  it('')
});
