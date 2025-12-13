import { test } from '@playwright/test';

import { LoginPage } from '../page/login';

test('Register user', async ({ page }) => {

  const login = new LoginPage(page);

  const userData = {
    firstName: 'John',
    lastName: 'Doe',
    address: 'Hyderabad',
    email: 'john@test.com',
    phone: '9876543210',
    gender: 'Male',
    hobbies: ['Cricket', 'Movies'],
    languages: ['English', 'Arabic'],
     password: 'Test@123',
    confirmPassword: 'Test@123'
    
  };

  await login.goto();
  await login.login(userData);
});
