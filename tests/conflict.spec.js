const{test,expect}=require('@playwright/test');
test("Demo",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
  await page.locator("#username").fill("Test1");
    
})
