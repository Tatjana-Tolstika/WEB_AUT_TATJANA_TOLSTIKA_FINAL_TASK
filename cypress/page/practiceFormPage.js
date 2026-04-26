class PracticeFormPage {
  visit() {
    cy.visit('https://demoqa.com/automation-practice-form')
  }

  fillFirstName(name) {
    cy.get('#firstName').type(name)
  }

  fillLastName(name) {
    cy.get('#lastName').type(name)
  }

  fillEmail(email) {
    cy.get('#userEmail').type(email)
  }

  selectGender(gender) {
    cy.contains('label', gender).click()
  }

  fillPhone(phone) {
    cy.get('#userNumber').type(phone)
  }

  setDateOfBirth(day, month, year) {
    cy.get('#dateOfBirthInput').click()
    cy.get('.react-datepicker__year-select').select(year)
    cy.get('.react-datepicker__month-select').select(month)
    cy.get(`.react-datepicker__day--0${day}:not(.react-datepicker__day--outside-month)`).click()
  }

  setSubject(subject) {
    cy.get('#subjectsInput').type(subject)
    cy.contains('.subjects-auto-complete__option', subject).click()
  }

  selectHobby(hobby) {
    cy.contains('label', hobby).click()
  }

  uploadImage(filePath) {
    cy.get('#uploadPicture').selectFile(filePath)
  }

  fillAddress(address) {
    cy.get('#currentAddress').type(address)
  }

  selectState(state) {
    cy.get('#state').click()
    cy.contains(state).click()
  }

  selectCity(city) {
    cy.get('#city').click()
    cy.contains(city).click()
  }

  submit() {
    cy.get('#submit').click()
  }

  validateResult(label, value) {
    cy.contains('.table-responsive td', label)
      .siblings('td')
      .should('have.text', value)
  }
}

export default new PracticeFormPage()