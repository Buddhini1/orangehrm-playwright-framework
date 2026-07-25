export class DashboardPage {

    constructor(page) {
        this.page = page;

        this.profileMenu = page.locator('.oxd-userdropdown-img');
        this.logoutButton = page.getByRole('menuitem', { name: 'Logout' });

        this.pimMenu = page.getByRole('link', { name: 'PIM' });
    }

    async openPIM() {
        await this.pimMenu.click();
    }

    async logout() {
        await this.profileMenu.click();
        await this.logoutButton.click();
    }

}
/* <img data-v-bdd6d943="" alt="profile picture" 
class="oxd-userdropdown-img" 
src="/web/index.php/pim/viewPhoto/empNumber/7">

<a href="/web/index.php/auth/logout" 
role="menuitem" 
class="oxd-userdropdown-link">Logout</a> */