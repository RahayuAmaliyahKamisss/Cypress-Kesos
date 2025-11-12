describe('Dashboard', () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.visit('/');
  });

  it('Cek Section Start Your Search', () => {
    cy.get('.form-search-home')
      .first()
      .should('be.visible')
      .within(() => {
        cy.contains('Start Your Search').should('be.visible');

        cy.get('input[placeholder="Cari di Kesoshub"]')
          .should('exist')
          .and('be.visible');

        cy.get('select')
          .should('exist')
          .and('be.visible')
          .find('option')
          .then(($options) => {
            expect($options.length).to.be.at.least(1);
            expect($options.eq(0)).to.contain('LKS');
          });

        cy.contains('button', 'Search')
          .should('exist')
          .and('be.visible');
      });
  });

  it('Cek Section Tab Trending & Topik Terbaru', () => {
    cy.get('.e-n-tabs', { timeout: 10000 }).should('be.visible');

    // Klik tab "Topik Terbaru"
    cy.get('#e-n-tab-title-1355794582')
      .should('be.visible')
      .and('contain.text', 'Topik Terbaru')
      .click();

    // Pastikan setiap .ks-grid muncul dan terlihat
    cy.get('.ks-grid', { timeout: 10000 })
      .should('exist')
      .and('be.visible')
      .each(($grid) => {
        cy.wrap($grid).within(() => {
          // Pastikan tiap card punya gambar
          cy.get('img').should('have.length.at.least', 1);
        });
      });

    cy.get('.e-n-tabs').should('be.visible').within(() => {
      cy.get('img:visible').should('have.length.at.least', 1);

      cy.get('.ks-grid:visible .ks-featured-card')
        .first()
        .within(() => {
          cy.get('.ks-category-text').should('be.visible');
          cy.get('.ks-post-meta .ks-date').should('be.visible');
          cy.get('.ks-post-meta .ks-author').should('be.visible');
          cy.get('.ks-featured-title a').should('be.visible');
          cy.get('.ks-featured-excerpt').should('be.visible');
          cy.get('.ks-post-stats .ks-post-views').should('be.visible');
          cy.get('.ks-post-stats .ks-post-likes').should('be.visible');
        });
    });
  });

  it('Section rekomendasi kategori', () => {
    cy.get('.elementor-element-8f7146d > .e-con-inner')
      .should('be.visible')
      .within(() => {
        cy.get('.elementor-element-02b278c > .elementor-element > .elementor-widget-container > .elementor-heading-title')
          .contains(/Kategori Rekomendasi/i)
          .should('be.visible');
        cy.get('#categoriesGrid').should('be.visible').children().should('have.length', 6);
      });
  });

  it('Section Blog lGi', () => {
    cy.get('.elementor-element-674d360 > :nth-child(1)').within(() => {
      cy.get('.elementor-element-3789776 > .elementor-widget-container > .elementor-heading-title')
        .contains('Diagnostic radiology')
        .should('be.visible');
      cy.get('.elementor-element-e04aaaf > .elementor-element > .elementor-widget-container > .attachment-large').should('be.visible');

      cy.get('.elementor-element-124fad4').within(() => {
        cy.get('img').should('have.length.at.least', 1);
        cy.get('.e-loop-item-4020 > .elementor-element-db6f894 > .elementor-element-f02f5de > .e-con-inner').should('have.length.at.least', 1);
      });
    });

    // Bagian lain yang juga masuk dalam "Blog" section
    cy.get('.elementor-element-0a84f61').within(() => {
      cy.get('.elementor-element-2089314 > .elementor-widget-container > .elementor-heading-title')
        .contains(/Anesthesiology/i)
        .should('be.visible');
      cy.get('.elementor-element-9992aca > .elementor-widget-container > .elementor-button-wrapper')
        .contains(/Semua Kategori/i)
        .should('be.visible');
      cy.get('img').should('have.length.at.least', 1);
      cy.get('.elementor-element-6f660ba > :nth-child(1) > .elementor-loop-container > .e-loop-item-3107 > .elementor-element-db6f894 > .elementor-element-f02f5de > .e-con-inner')
        .should('have.length.at.least', 1);
    });
  });

  it('Informasi yang dibutuhkan', () => {
    cy.get('.elementor-element-0a343c8').should('be.visible').within(() => {
      cy.get('.elementor-element-ade058e > .elementor-widget-container > .elementor-heading-title')
        .contains(/Kesos hub memberi Anda Informasi yang paling dibutuhkan/i)
        //.should('be.visible');
      cy.get('.elementor-element-ade058e > .elementor-widget-container > .elementor-heading-title')
        .should('have.length.at.least', 1);
    });
  });

  it('Section LKS Kesos Hub', () => {
    cy.get('.elementor-element-16c172a').should('be.visible').within(() => {
      cy.get('.kesos-hub-content .kesos-hub-title').contains(/LKS Kesos Hub/i).should('exist').and('be.visible')
      cy.get('[id^="ks-hospitals-hub"] .kesos-hub-description p').should('be.visible')
      cy.get('[id^="ks-hospitals-hub"] .view-all-link', { timeout: 10000 }).should('be.visible')
      cy.get('.regular-items-section .ks-grid', { timeout: 10000 }).should('exist');
    });
  });
});
