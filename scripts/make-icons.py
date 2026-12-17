#!/usr/bin/env python3
"""ENGLISH MASTER launcher icon: মালিকের 1254x1254 icon থেকে সব Android size।
Repo push UTF-8 only, তাই icon resources/icon.b64.txt হিসেবে থাকে; এখানে decode হয়।
Local-এ resources/icon.png থাকলে সেটাই ব্যবহার হয়।"""
import base64
import io
import os
import re
import sys

from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RES = os.path.join(ROOT, "android", "app", "src", "main", "res")

png_path = os.path.join(ROOT, "resources", "icon.png")
if os.path.exists(png_path):
    data = open(png_path, "rb").read()
else:
    data = base64.b64decode(open(os.path.join(ROOT, "resources", "icon.b64.txt")).read())
icon = Image.open(io.BytesIO(data)).convert("RGB")
print("source icon", icon.size)

# density -> (legacy launcher px, adaptive foreground px)
DENSITIES = {
    "mdpi": (48, 108),
    "hdpi": (72, 162),
    "xhdpi": (96, 216),
    "xxhdpi": (144, 324),
    "xxxhdpi": (192, 432),
}

for density, (legacy, fg) in DENSITIES.items():
    folder = os.path.join(RES, f"mipmap-{density}")
    os.makedirs(folder, exist_ok=True)
    square = icon.resize((legacy, legacy), Image.LANCZOS)
    square.save(os.path.join(folder, "ic_launcher.png"))
    # round variant
    mask = Image.new("L", (legacy, legacy), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, legacy, legacy), fill=255)
    round_img = Image.new("RGBA", (legacy, legacy), (0, 0, 0, 0))
    round_img.paste(square, (0, 0), mask)
    round_img.save(os.path.join(folder, "ic_launcher_round.png"))
    # adaptive foreground: safe zone-এর জন্য icon 72% আকারে মাঝখানে
    canvas = Image.new("RGBA", (fg, fg), (0, 0, 0, 0))
    inner = int(fg * 0.72)
    canvas.paste(icon.resize((inner, inner), Image.LANCZOS),
                 ((fg - inner) // 2, (fg - inner) // 2))
    canvas.save(os.path.join(folder, "ic_launcher_foreground.png"))
    print(density, legacy, fg)

# adaptive background colour (icon-এর গাঢ় সবুজ ধাঁচ)
values = os.path.join(RES, "values")
os.makedirs(values, exist_ok=True)
bg_path = os.path.join(values, "ic_launcher_background.xml")
with open(bg_path, "w") as f:
    f.write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
            '    <color name="ic_launcher_background">#14532D</color>\n</resources>\n')

# app name + version নিশ্চিত করা
strings = os.path.join(values, "strings.xml")
if os.path.exists(strings):
    s = open(strings).read()
    s = re.sub(r'(<string name="app_name">)[^<]*(</string>)',
               r"\g<1>ENGLISH MASTER\g<2>", s)
    s = re.sub(r'(<string name="title_activity_main">)[^<]*(</string>)',
               r"\g<1>ENGLISH MASTER\g<2>", s)
    open(strings, "w").write(s)

gradle = os.path.join(ROOT, "android", "app", "build.gradle")
if os.path.exists(gradle):
    g = open(gradle).read()
    g = re.sub(r"versionCode\s+\d+", "versionCode 1", g)
    g = re.sub(r'versionName\s+"[^"]*"', 'versionName "1.0"', g)
    open(gradle, "w").write(g)
    print("versionCode 1 / versionName 1.0 set")

# adaptive icon: আমাদের generated foreground PNG + background colour
adaptive = ('<?xml version="1.0" encoding="utf-8"?>\n'
            '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
            '    <background android:drawable="@color/ic_launcher_background"/>\n'
            '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n'
            '</adaptive-icon>\n')
anydpi = os.path.join(RES, "mipmap-anydpi-v26")
os.makedirs(anydpi, exist_ok=True)
for name in ("ic_launcher.xml", "ic_launcher_round.xml"):
    open(os.path.join(anydpi, name), "w").write(adaptive)
print("icons done")
