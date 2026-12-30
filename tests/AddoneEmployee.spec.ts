import{test , expect} from '@playwright/test'
import myexcel from 'xlsx'
import myjson from 'fs'

test.describe("Test Scenario on Adding of One Employee", ()=>
{

    function readMyExcel(fpath : string, sname : string)
    {
        const wb = myexcel.readFile(fpath);
        const ws : any = wb.Sheets[sname];
        const data = myexcel.utils.sheet_to_json(ws , {header : 1})
        return data;
    }
    let page : any;
    let context;
    let jsondata : any;
    test.beforeAll("Launching the application", async({browser})=>
    {
        context = await browser.newContext();
        page = await context.newPage();
        jsondata  = JSON.parse(myjson.readFileSync("./EmpInfo/LocatorsData.json", 'utf-8'));
        await page.goto(jsondata.URL)
        console.log("Hurry I have Opened my Application")
        
        await page.waitForTimeout(1000)
    })

    test("Test Case on Adding One Employee", async()=>
    {
        test.setTimeout(1000000);
        const login : any = readMyExcel("./EmpInfo/LoginData.xlsx", "EmpLogin");
        const edata : any = readMyExcel("./EmpInfo/LoginData.xlsx", "AllEmp");
        await page.locator(jsondata.XUN).fill(login[1][0])
        await page.locator(jsondata.XPWD).fill(login[1][1])
        await page.waitForTimeout(1000)
        await page.locator(jsondata.XSUB).click();
        await page.waitForTimeout(500);
        await page.locator(jsondata.XPIM).hover();
        await page.waitForTimeout(500);
        await page.locator(jsondata.XADD).click();
        await page.waitForTimeout(1000)
        const F = page.frameLocator(jsondata.XFRAME);
        await F.locator(jsondata.XID).fill(String(edata[1][0]))
        await F.locator(jsondata.XFIRST).fill(edata[1][1])
        await F.locator(jsondata.XLAST).fill(edata[1][2])
        await F.locator(jsondata.XMID).fill(edata[1][3])
        await F.locator(jsondata.XNICK).fill(edata[1][4])
        await page.waitForTimeout(500);
        await F.locator(jsondata.XPHOTO).setInputFiles("./EmpPhotos/V-Model.jpg")
        await page.waitForTimeout(500);
        await F.locator(jsondata.XSAVE).click();
        await page.waitForTimeout(3000);
        await F.locator(jsondata.XBACK).click();



        await page.waitForTimeout(3000)

    })
})
