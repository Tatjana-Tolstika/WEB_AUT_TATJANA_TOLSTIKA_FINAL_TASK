import PracticeFormPage from '../page/practiceFormPage'

describe('Practice Form', () => {
  beforeEach(() => {
    PracticeFormPage.visit()
  })

  it('should fill and submit the form and validate results', () => {
    PracticeFormPage.fillFirstName('Tatjana')
    PracticeFormPage.fillLastName('Tolstika')
    PracticeFormPage.fillEmail('tatjana@test.com')
    PracticeFormPage.selectGender('Female')
    PracticeFormPage.fillPhone('1234567890')
    PracticeFormPage.setDateOfBirth('28', 'February', '1930')
    PracticeFormPage.setSubject('Economics')
    PracticeFormPage.selectHobby('Music')
    PracticeFormPage.uploadImage('cypress/files/bulldog.jpg')
    PracticeFormPage.fillAddress('123 Test Street')
    PracticeFormPage.selectState('NCR')
    PracticeFormPage.selectCity('Delhi')
    PracticeFormPage.submit()

    // Validācija
    PracticeFormPage.validateResult('Student Name', 'Tatjana Tolstika')
    PracticeFormPage.validateResult('Student Email', 'tatjana@test.com')
    PracticeFormPage.validateResult('Gender', 'Female')
    PracticeFormPage.validateResult('Mobile', '1234567890')
    PracticeFormPage.validateResult('Date of Birth', '28 February,1930')
    PracticeFormPage.validateResult('Subjects', 'Economics')
    PracticeFormPage.validateResult('Hobbies', 'Music')
    PracticeFormPage.validateResult('Address', '123 Test Street')
    PracticeFormPage.validateResult('State and City', 'NCR Delhi')
  })
})