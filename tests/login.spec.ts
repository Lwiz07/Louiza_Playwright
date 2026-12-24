
import {test, expect} from '@playwright/test';
import {LoginPage} from './pages/LoginPage';
import connexion from '../data/connexion.json';
import users from '../data/users.json';

test.describe('Tests de connexion', () => {

        test('connexion réussie', { tag: '@smoke'}, async ({page}) => {
            const loginPage = new LoginPage(page);
            await loginPage.gotosaucedemo ();
            await loginPage.login(connexion.username, connexion.password);
            await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
            await expect(page.locator('.title')).toHaveText('Products');
            
        });

        test('login échoué avec un utilisateur bloqué', {tag: ["@smoke", "@TNR"]}, async ({page}) => {
            const loginPage = new LoginPage(page);
            await loginPage.gotosaucedemo ();
            await loginPage.login(connexion.usernameocked, connexion.password);
            await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
        });
        test('mauvais mot de passe', async ({page}) => {
            const loginPage = new LoginPage(page);
            await loginPage.gotosaucedemo ();
            await loginPage.login(connexion.username, connexion.password_faux);
            await expect(loginPage.errorMessage).toContainText('do not match any user');

        });
        // Test
        test('Tests avec plusieurs logins', async ({page}) => {
            const loginPage = new LoginPage(page); 
            await loginPage.gotosaucedemo();
            
            for (const user of users) {
                await loginPage.login(user.username, user.password);

                console.log(`Test de connexion avec ${user.username} et ${user.password}`);
                console.log(`Message derreur attendu : ${user.error}`);
            };
    });
    });
