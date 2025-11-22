// cypress/e2e/simple_appointment.cy.js

describe('🩺 Basit Hastane Randevu Sistemi', () => {

    const API_URL = 'http://127.0.0.1:3000';

    const W = {
        tiny: 400,
        small: 800,
        medium: 1500,
        long: 3000,
    };

    before(() => {
        cy.viewport(1400, 900);

        cy.request('GET', `${API_URL}/appointments`).then((res) => {
            const list = res.body || [];
            list.forEach((appt) => {
                cy.request('DELETE', `${API_URL}/appointments/${appt.id}`);
            });
        });
    });

    it('Formdan randevu oluşturur ve tabloda gösterir (GÖRSEL DEMO)', () => {

        cy.visit('frontend/index.html');
        cy.wait(W.medium);

        // İsim
        cy.get('#firstName')
            .should('be.visible')
            .clear()
            .type('Ayşe', { delay: 120 });
        cy.wait(W.small);

        // Soyisim
        cy.get('#lastName')
            .should('be.visible')
            .clear()
            .type('Yılmaz', { delay: 120 });
        cy.wait(W.small);

        // TC – iki parça
        cy.get('#tc').clear();
        cy.get('#tc').type('12345', { delay: 180 });
        cy.wait(W.small);
        cy.get('#tc').type('678901', { delay: 180 });
        cy.wait(W.medium);

        // ❗ .click() kaldırıldı (select için yasak)
        // cy.get('#doctor').click();  ← kaldırdık!

        cy.wait(W.small); // Videoda menünün görüldüğü hissi için

        cy.get('#doctor').select('Dr. John Smith');
        cy.wait(W.medium);

        // Randevu oluştur
        cy.contains('button', 'Randevuyu Oluştur')
            .should('be.visible')
            .click();

        cy.wait(W.medium);

        cy.get('#resultMessage', { timeout: 10000 })
            .should('contain', 'Randevu')
            .and('contain', 'başarıyla');

        cy.wait(W.small);

        // Tabloya düşmüş mü?
        cy.get('#apptList tr', { timeout: 10000 })
            .should('have.length', 1);

        cy.contains('#apptList tr', 'Ayşe Yılmaz')
            .should('contain', 'Dr. John Smith');

        cy.wait(W.long);
    });

});
