describe('Cari LKS / Pakar', () =>{
    beforeEach(() => {
    cy.viewport(1440, 900);
    cy.visit('/');
    cy.contains('Cari LKS/Praktisi').click()
  });
  it ('Cek LKS', ()=>{
    cy.get('.ks-booking-page').should('be.visible').within(()=>{
      cy.contains('Cari LKS & Praktisi Sosial dengan Mudah!').should('be.visible')  
      cy.get('.ks-relative > :nth-child(2) > .ks-bg-white').should('be.visible').within(()=>{
        cy.get('.ks-flex').should('have.css', 'justify-content', 'center').and('have.css', 'align-items', 'center');
        cy.contains('Drs. Bambang Sutrisno').should('be.visible', 'center');
        cy.contains('Pekerja Sosial Spesialis').should('be.visible', 'center',);
      })
    })
    cy.get('.ks--mt-8').should('be.visible').within(()=>{
        cy.get('[data-tab="lks"]').should('be.visible').click();
        cy.get('#form-lks').should('be.visible').within(()=>{
        cy.get('.ks-lks-search-form').contains('label', 'Provinsi').should('be.visible')
        cy.get('.ks-lks-search-form .select2-selection__rendered').should('be.visible').and('contain.text', 'Semua Provinsi');
        cy.get('.ks-lks-search-form > .sm\\:ks-grid-cols-2 > :nth-child(2)').should('be.visible').within(() => {
            cy.contains('Kabupaten/Kota').should('be.visible');
            cy.get('.select2-selection__rendered').should('contain.text', 'Semua Kabupaten/Kota').click();
        });
        })
      })
    cy.get('.ks-booking-page > :nth-child(3)')
    .should('be.visible')
    .within(() => {
      // Pastikan ada minimal 1 card (gunakan selector umum)
      cy.get('.card, .ks-card, .col, div')
        .filter(':has(img)')
        .first()
        .within(() => {
          // Pastikan gambar ada
          cy.get('img').should('be.visible');

          // Pastikan nama atau judul LKS muncul
          cy.get('h5, h4, a, .title')
            .should('exist')
            .and('be.visible');

          // Pastikan lokasi tampil
          cy.contains(/Bandung|Jawa|Aceh|Ambon|Maluku/i).should('exist');

          // Pastikan tombol "Lihat Detail" ada
          cy.contains('Lihat Detail').should('be.visible');
        });
    });
  })
  it('Cek Praktisi Sosial', ()=>{
        cy.get('[data-tab="praktisi"]').should('be.visible').click()
        cy.url().should('include', '/direktori/?tab=praktisi')
        cy.get('.ks-booking-page > :nth-child(3)')
    .should('be.visible')
    .within(() => {
      // Pastikan ada minimal 1 card (gunakan selector umum)
      cy.get('.card, .ks-card, .col, div')
        .filter(':has(img)')
        .first()
        .within(() => {
          // Pastikan gambar ada
          cy.get('img').should('be.visible');

          // Pastikan nama atau judul LKS muncul
          cy.get('h5, h4, a, .title')
            .should('exist')
            .and('be.visible');

          // Pastikan lokasi tampil
          cy.contains(/Bandung|Jawa|Aceh|Ambon|Maluku/i).should('exist');

          // Pastikan tombol "Lihat Detail" ada
          cy.contains('Lihat Detail').should('be.visible');
        });
    });
  })
  it('Cek Pakar', ()=>{
        cy.get('[data-tab="pakar"]').should('be.visible').click()
        cy.url().should('include', '/direktori/?tab=pakar')
        cy.get('.ks-booking-page > :nth-child(3)')
    .should('be.visible')
    .within(() => {
      // Pastikan ada minimal 1 card (gunakan selector umum)
      cy.get('.card, .ks-card, .col, div')
        .filter(':has(img)')
        .first()
        .within(() => {
          // Pastikan gambar ada
          cy.get('img').should('be.visible');

          // Pastikan nama atau judul LKS muncul
          cy.get('h5, h4, a, .title')
            .should('exist')
            .and('be.visible');

          // Pastikan lokasi tampil
          cy.contains(/Bandung|Jawa|Aceh|Ambon|Maluku/i).should('exist');

          // Pastikan tombol "Lihat Detail" ada
          cy.contains('Lihat Detail').should('be.visible');
        });
    });
  })
  it('Menampilkan minimal 1 card LKS dengan informasi dasar', () => {
  
});

});

  