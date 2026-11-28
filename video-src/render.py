"""Render a scene HTML to MP4 by stepping its timeline frame by frame.
usage: python3 render.py scenes/chatbot.html out.mp4 [--frames 3,8,12]  (frames = preview PNG seconds)"""
import sys, asyncio, subprocess, pathlib
from playwright.async_api import async_playwright
FPS=30
async def main():
    src=pathlib.Path(sys.argv[1]).resolve(); out=sys.argv[2]
    preview=[float(x) for x in sys.argv[4].split(",")] if len(sys.argv)>4 and sys.argv[3]=="--frames" else None
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-proxy-server","--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1280,"height":720})
        await pg.goto(src.as_uri()); await pg.wait_for_timeout(400)
        await pg.evaluate("document.fonts.ready")
        dur=await pg.evaluate("window.SCENE.dur")
        if preview:
            for s in preview:
                await pg.evaluate(f"setT({s})")
                await pg.screenshot(path=f"{out}_{s}.png")
            await b.close(); return
        ff=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","image2pipe","-framerate",str(FPS),"-i","-",
            "-c:v","libx264","-profile:v","high","-preset","veryfast","-crf","23","-pix_fmt","yuv420p","-movflags","+faststart",out],stdin=subprocess.PIPE)
        n=int(dur*FPS)
        for i in range(n):
            await pg.evaluate(f"setT({i/FPS})")
            ff.stdin.write(await pg.screenshot(type="jpeg",quality=92))
        ff.stdin.close(); ff.wait()
        await b.close()
asyncio.run(main())
