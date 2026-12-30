import{test , expect} from '@playwright/test'
import myexcel from 'xlsx'
import myjson from 'fs'

test.describe("Test Scenario on Adding of Mutiple Employees", ()=>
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
        context = await browser.newContext({
            recordVideo : {
                dir : "./MyTestVideo/",
                size : {width : 1920 , height : 1080}
            }
        });
        page = await context.newPage();
        jsondata  = JSON.parse(myjson.readFileSync("./EmpInfo/LocatorsData.json", 'utf-8'));
        await page.goto(jsondata.URL)
        console.log("Hurry I have Opened my Application")
        
        await page.waitForTimeout(1000)
    })

    test("Test Case on Adding Multiple Employees", async()=>
    {
        test.setTimeout(1000000);
        const login : any = readMyExcel("./EmpInfo/LoginData.xlsx", "EmpLogin");
        const edata : any = readMyExcel("./EmpInfo/LoginData.xlsx", "AllEmp");
        await page.locator(jsondata.XUN).fill(login[1][0])
        await page.locator(jsondata.XPWD).fill(login[1][1])
        await page.waitForTimeout(1000)
        await page.locator(jsondata.XSUB).click();
        await page.waitForTimeout(1000);
        await page.screenshot({path : "./TestEvidences/Afterlogin.jpg"})
        for(let r = 1 ; r < edata.length ; r++)
        {
        await page.waitForTimeout(500);
        await page.locator(jsondata.XPIM).hover();
        await page.waitForTimeout(500);
        await page.locator(jsondata.XADD).click();
        await page.waitForTimeout(1000)
        const F = page.frameLocator(jsondata.XFRAME);
        await F.locator(jsondata.XID).fill(String(edata[r][0]))
        await F.locator(jsondata.XFIRST).fill(edata[r][1])
        await F.locator(jsondata.XLAST).fill(edata[r][2])
        await F.locator(jsondata.XMID).fill(edata[r][3])
        await F.locator(jsondata.XNICK).fill(edata[r][4])
        await page.waitForTimeout(1000);
        await F.locator(jsondata.XPHOTO).setInputFiles("./EmpPhotos/" +edata[r][1] +".jpg")
        await page.waitForTimeout(1000);
        await page.screenshot({path : "./TestEvidences/" +edata[r][1] +"_BeforeSave.jpg"})
        await F.locator(jsondata.XSAVE).click();
        await page.waitForTimeout(3000);
        await page.screenshot({path : "./TestEvidences/" +edata[r][1] +"_AfterSave.jpg"})
        await F.locator(jsondata.XBACK).click();
        await page.waitForTimeout(2000);
        await page.screenshot({path : "./TestEvidences/" +edata[r][1] +"_AfterAdded.jpg"})
        console.log("Successfully added the employee with employee name as : " +edata[r][1])
        }  //for loop ends


        await page.waitForTimeout(3000)

    })
})
