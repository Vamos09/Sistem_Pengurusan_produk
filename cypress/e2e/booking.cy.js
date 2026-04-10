describe('Sistem Pengurusan Produk', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5500/index.html');
  });

  it('Paparan Tajuk & Jadual', () => {
    cy.contains('Sistem Pengurusan Produk');
    cy.get('table').should('exist');
  });

  it('Ujian Tambah Produk', () => {
    cy.contains('Sistem Pengurusan Produk');

    cy.get('#name').should('exist').type('Produk Test');
    cy.get('#category').type('Test');
    cy.get('#price').type('100');

    cy.get('.btn-primary').click();

    cy.contains('Produk Test');
  });

  it('Ujian Hapus Produk', () => {
    cy.get('tbody tr').should('have.length.greaterThan', 0);

    cy.get('.btn-delete').first().click();
  });

});