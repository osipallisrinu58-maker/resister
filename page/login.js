class LoginPage {
  constructor(page) {
    this.page = page;
    //import { test ,expect } from "@playwright/test";
//test("Demo test", async ({page})=>{
  //  await page.goto("https://demo.automationtesting.in/Register.html");
    this.name= page.locator("input[placeholder='First Name']");
    this.lastname =page.locator("input[placeholder='Last Name']");
    this.adress=page.locator("//label[text()='Address']/following-sibling::div//textarea");

    this.email=page.locator("input[type='email']");
    this.phone=page.locator("input[type='tel']");
    this.genderMale=page.locator("//input[@value='Male']");
    this.hobbiesCricket=page.locator("//input[@id='checkbox1']");
    this.hobbiesMovies=page.locator("//input[@id='checkbox2']");
    this.hobbiesHockey=page.locator("//input[@id='checkbox3']");    
    this.languageDropdown=page.locator("//div[@id='msdd']");
    this.skillsDropdown=page.locator("//select[@id='Skills']");
    this.countryDropdown=page.locator("//span[@role='presentation']");
    this.selectCountryInput=page.locator("//input[@type='search']");

    this.yearDropdown=page.locator("//select[@id='yearbox']");
    this.monthDropdown=page.locator("//select[@placeholder='Month']");
    this.dayDropdown=page.locator("//select[@id='daybox']");
    this.password=page.locator("//input[@id='firstpassword']");
    this.confirmPassword=page.locator("//input[@id='secondpassword']");
    this.submitButton=page.locator("#submitbtn");
  }
    async goto() {
    await this.page.goto('https://demo.automationtesting.in/Register.html');
  }
   async fillName(firstName, lastName) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
  }

  async fillContact(address, email, phone) {
    await this.address.fill(address);
    await this.email.fill(email);
    await this.phone.fill(phone);
  }

  async selectGender(gender) {
    if (gender === 'Male') {
      await this.maleRadio.check();
    } else {
      await this.femaleRadio.check();
    }
  }

  async selectHobbies(hobbies = []) {
    for (const hobby of hobbies) {
      await this.page.locator(`//input[@type='checkbox']/following-sibling::label[text()='${hobby}']`).check();
    }
  }

  async selectLanguages(languages = []) {
    await this.languagesDropdown.click();
    for (const lang of languages) {
      await this.page.locator(`//a[text()='${lang}']`).click();
    }
  }
  asyncenetrPassword(password,confirmPassword){ {
  await this.password.fill(user.password);
    await this.confirmPassword.fill(user.confirmPassword);
  }

  async submit() {
    await this.submitBtn.click();
  }
}
}

    
//   }async login(user) {
//     await this.fillName(user.firstName, user.lastName);
//     await this.fillContact(user.address, user.email, user.phone);
//     await this.selectGender(user.gender);
//     await this.selectHobbies(user.hobbies);
//     await this.selectLanguages(user.languages);     
//     await this.enetrPassword(user.password,user.confirmPassword);
//     await this.submit();
//   }

module.exports = { LoginPage };