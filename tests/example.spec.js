// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://cookingenie.com/auth/login?auth=1');
  await expect (page).toHaveURL("https://cookingenie.com/auth/login?auth=1");


  await page.locator("//*[@id='login_btn_2']").click();

  await page.locator('//*[@id="phone_email"]').fill("mukul.malik167189@gmail.com");

  await page.locator('//*[@id="password"]').fill("Mukul@123")

  await page.locator('//*[@id="login_btn_1"]').click();


  await page.locator('//*[@id="header-link-explore"]').click();


  await page.locator('//*[@id="chef-card-view-menu-button-6"]').click();

   
  const plusbtn= page.locator('//*[@id="counter-plus-button"]');
  const minusbtn =page.locator('//*[@id="counter-minus-button"]');

  for(let i=0;i< 5 ;i++){
     await plusbtn.click();


  }
   for(let i=0;i< 5 ;i++){
     await minusbtn.click();


  }
  await page.locator("//div[@id='tab_5']//button[text()='29']").click();

await page.locator("//*[@id='comboCustomize0']").click();


await page.waitForTimeout(2000);
  await page.locator('//*[@id="enterZipCode"]').fill("Highland Heights, Kentucky");
  await page.keyboard.press("ArrowDown");
await page.keyboard.press("ArrowDown"); 
await page.keyboard.press("Enter");

await page.locator("//*[@id='confirmLocation']").click();

await page.locator("//*[@id='day-May-27']").click();

await page.locator('//*[@id="time-slot-4"]').click();

await page.locator('//*[@id="Confirm-date-time-button"]').click();







});

