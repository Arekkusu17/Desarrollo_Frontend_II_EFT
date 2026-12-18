describe('Library', () => {
    beforeEach(() => {
        cy.visit('/');
        cy.contains('Catálogo de libros');
        cy.get('img.cover')
            .should('have.length', 16)
            .each((cover) => {
                cy.wrap(cover).should('have.prop', 'naturalWidth').and('be.gt', 0);
            });
    });
    afterEach(() => {
        cy.window().then((win) => {
            if (win.__coverage__) cy.task('collect', win.__coverage__);
        });
    });
    it('searches by author and ISBN and resets filters', () => {
        cy.contains('button', 'Novela').click();
        cy.contains('10 libros');
        cy.get('h2').should('have.length', 10);
        cy.get('input').type('garcia');
        cy.contains('1 libro');
        cy.get('input').clear().type('9788413628448');
        cy.contains('h2', 'Mujercitas');
        cy.get('img.cover').should('have.prop', 'naturalWidth').and('be.gt', 0);
        cy.get('input').type('0');
        cy.contains('Limpiar filtros').click();
        cy.contains('16 libros');
    });
    it('shows borrowed copies and reader dates', () => {
        cy.viewport(1366, 768);
        cy.contains('button', 'Misterio').click();
        cy.contains('2 libros');
        cy.screenshot('mystery', { capture: 'viewport' });
        cy.contains('h2', 'Asesinato').click();
        cy.contains('Disponibles 0');
        cy.contains('Diego Ríos');
        cy.contains('Devolución 25/12/2026');
        cy.screenshot('detail', { capture: 'viewport' });
        cy.contains('Volver al catálogo').click();
        cy.contains('2 libros');
    });
    it('links a user to a book and handles empty loans', () => {
        cy.contains('Préstamos').click();
        cy.contains('Sin préstamos activos.');
        cy.viewport(375, 900);
        cy.get('img.cover')
            .should('have.length', 7)
            .each((cover) => {
                cy.wrap(cover).should('have.prop', 'naturalWidth').and('be.gt', 0);
            });
        cy.document().then((doc) => cy.wrap(doc.documentElement.scrollWidth).should('be.lte', 375));
        cy.screenshot('loans-mobile', { capture: 'viewport' });
        cy.get('img[src$="/dune.webp"]').click();
        cy.contains('Disponibles 3');
        cy.contains('Catálogo').click();
        cy.contains('h2', 'La casa').click();
        cy.contains('Sin préstamos activos.');
    });
    it('fits mobile and desktop widths', () => {
        for (const width of [375, 768, 1366]) {
            cy.viewport(width, 900);
            cy.document().then((doc) =>
                cy.wrap(doc.documentElement.scrollWidth).should('be.lte', width),
            );
            cy.screenshot('catalog-' + width, { capture: 'viewport' });
        }
    });
});
