describe('Testes E2E - Sistema Biblioteca Saber', () => {

  it('REQ01 - Deve carregar a página e a listagem de alunos', () => {
    cy.intercept('GET', '**/aluno*').as('getAlunos');
    cy.visit('http://localhost:8080/aluno');

    cy.wait('@getAlunos').its('response.statusCode').should('be.oneOf', [200, 304]);
    cy.get('body').should('be.visible');
  });

  it('REQ02 - Deve carregar os exemplares disponíveis via endpoint do backend', () => {
    cy.intercept('GET', '**/exemplar/disponiveis*').as('getExemplares');

    cy.visit('http://localhost:8080/exemplar');
    cy.wait('@getExemplares').its('response.statusCode').should('be.oneOf', [200, 304]);

    cy.get('select').should('exist');
  });

  it('REQ03 - Deve carregar o histórico de empréstimos sem erros', () => {
    cy.intercept('GET', '**/historico*').as('getHistorico');

    cy.visit('http://localhost:8080/historico');
    cy.wait('@getHistorico').its('response.statusCode').should('be.oneOf', [200, 304]);

    cy.contains(/Histórico/i).should('be.visible');
  });

});
