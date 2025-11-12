describe('Footer Section Test', () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.visit('/')
  })

  it('Scroll ke bawah dan verifikasi footer tampil', () => {
    // Scroll ke bagian paling bawah halaman
    cy.scrollTo('bottom')

   // Pastikan footer terlihat
cy.get('footer', { timeout: 10000 }).should('be.visible');

// Verifikasi kolom dan judul utama di footer
cy.contains('Kategori', { timeout: 5000 }).should('exist');
cy.contains('Informasi', { timeout: 5000 }).should('exist');
cy.contains('Kesos Hub', { timeout: 5000 }).should('exist');
cy.contains('Hubungi Kami', { timeout: 5000 }).should('exist');

// Verifikasi isi dari masing-masing bagian footer
cy.contains('Kesehatan Gigi').should('be.visible');
cy.contains('Kesehatan Kulit').should('be.visible');
cy.contains('Kebijakan Privasi').should('be.visible');
cy.contains('Tentang Kami').should('be.visible');
cy.contains('Kontak Kami').should('be.visible');
cy.contains('Karir').should('be.visible');

// Verifikasi email dan kontak muncul di kolom Hubungi Kami
cy.contains('info@domainmail.com', { timeout: 5000 }).should('exist');
cy.contains('(0800) 1234 567891', { timeout: 5000 }).should('exist');
cy.contains('123 New Street').should('exist');

// Verifikasi link bawah footer
cy.contains('Privacy Policy').should('be.visible');
cy.contains('Terms Conditions').should('be.visible');
cy.contains('Contact Us').should('be.visible');

// Pastikan logo footer muncul
cy.get('footer img', { timeout: 5000 }).first().should('be.visible');

// Pastikan teks hak cipta muncul
cy.contains('© 2025. All rights reserved.').should('exist');
  })
})
