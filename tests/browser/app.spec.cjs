const { test, expect } = require('@playwright/test');

test('browses 118 elements, filters, selects with keyboard, and keeps mobile layout bounded', async ({page},info) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const apiCalls=[];
  page.on('request',req=>{if(new URL(req.url()).pathname.startsWith('/api/'))apiCalls.push(req.url());});
  await page.goto('./');
  const gold = page.getByRole('button',{name:/\(Au\), 79/});
  await expect(gold).toBeVisible();
  await expect(page.locator('.grid-periodic button')).toHaveCount(118);
  const search=page.getByRole('textbox',{name:'جستجوی عنصر'});
  await search.fill('Gold');
  await expect(page.getByRole('button',{name:/\(H\), 1$/})).toBeDisabled();
  await expect(gold).toBeEnabled();
  await gold.focus();
  await page.keyboard.press('Enter');
  await expect(gold).toHaveAttribute('aria-pressed','true');
  await search.fill('');
  await expect(page.getByRole('button',{name:/\(H\), 1$/})).toBeEnabled();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2)).toBe(true);
  if(info.project.name.includes('pages'))expect(apiCalls).toEqual([]);
  else expect(apiCalls.length).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test('comparison, quiz and phase controls run in browser', async ({page})=>{
  await page.goto('./');
  const gold=page.getByRole('button',{name:/\(Au\), 79/});
  await expect(gold).toBeVisible();
  await gold.click();
  await page.getByRole('button',{name:'+ مقایسه',exact:true}).click();
  await page.getByTitle('مشاهده جدول مقایسه').click();
  await expect(page.getByRole('heading',{name:/مقایسه/})).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByTitle('شروع آزمون و چالش').click();
  await expect(page.getByRole('heading',{name:'آزمون و چالش شیمی'})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading',{name:'آزمون و چالش شیمی'})).toHaveCount(0);
  await expect(page.getByText('تخمین آموزشی فاز', {exact:false})).toBeVisible();
});


test('temperature, quiz answer, compound presets, and unavailable WebGL remain usable', async ({page}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      if (['webgl', 'webgl2', 'experimental-webgl'].includes(type)) return null;
      return original.call(this,type,...args);
    };
  });
  const errors=[];
  page.on('pageerror', e=>errors.push(e.message));
  await page.goto('./');
  await expect(page.getByRole('button',{name:/\(H\), 1$/})).toBeVisible();
  const temp=page.getByRole('slider',{name:'دما بر حسب کلوین'});
  await temp.fill('1000');
  await expect(page.getByText('1000 K /', {exact:false})).toBeVisible();
  await page.getByRole('button',{name:'مدل ۳D'}).click();
  await expect(page.getByText('رندر سه‌بعدی WebGL در این محیط در دسترس نیست.')).toBeVisible();
  await expect(page.getByText('مدل شماتیک آموزشی؛ مسیر واقعی الکترون‌ها نیست')).toBeVisible();
  await page.getByTitle('شروع آزمون و چالش').click();
  await page.getByRole('button',{name:'عدد اتمی',exact:true}).click();
  const options=page.locator('button').filter({hasText:/^\d+$/});
  await options.first().click();
  await expect(page.getByText(/پاسخ (صحیح|نادرست)!/)).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByTitle('باز کردن مولکول‌ساز').click();
  await page.getByRole('button',{name:/آب/}).first().click();
  await expect(page.getByText(/جرم مولی: 18\.0/)).toBeVisible();
  expect(errors).toEqual([]);
});
