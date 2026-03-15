const { chromium } = require('playwright');

(async () => {
  // 启动浏览器（非无头模式，可以看到操作过程）
  const browser = await chromium.launch({
    headless: false,
    slowMo: 300
  });

  const page = await browser.newPage();

  // 访问网站
  console.log('正在访问 https://linfengchen.com/');
  await page.goto('https://linfengchen.com/', { waitUntil: 'networkidle' });

  // 等待页面加载和动画完成
  await page.waitForTimeout(3000);

  // 点击"介绍"区域（中间的圆形按钮）
  console.log('正在点击"介绍"区域...');

  // 根据aria-label查找"关于我"按钮并点击
  await page.locator('[aria-label="关于我"]').click({ force: true });
  console.log('已点击"介绍"区域！');

  // 等待动画完成
  await page.waitForTimeout(2000);

  // 使用 force click 绕过稳定性检查
  console.log('正在点击"了解我"按钮...');
  await page.locator('button:has-text("了解我")').click({ force: true });

  console.log('已点击"了解我"按钮！');
  console.log('操作完成！浏览器保持打开，请查看结果。');

  // 保持浏览器打开
  // await browser.close();
})();
