import asyncio,sys,os
from playwright.async_api import async_playwright
async def main(th):
    os.makedirs(f'fr_{th}',exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(f'file:///home/claude/work/cta_{th}.html'); await pg.wait_for_timeout(500)
        for f in range(105):
            await pg.evaluate(f'seek({f*1000/30})')
            await pg.screenshot(path=f'fr_{th}/{f:04d}.png')
        await b.close()
asyncio.run(main(sys.argv[1]))
