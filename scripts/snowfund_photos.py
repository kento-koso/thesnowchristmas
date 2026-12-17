#!/usr/bin/env python3
"""雪募金ページに会期中の写真を足す（macOS の sips を使う）。

使い方:
  python3 scripts/snowfund_photos.py park 写真1.jpg 写真2.HEIC ...   # 夕陽公園へ運ぶ写真
  python3 scripts/snowfund_photos.py play 写真1.jpg ...              # 子どもたちが遊ぶ写真
  python3 scripts/snowfund_photos.py play --clear                    # その枠を空に戻す
写真は長辺1200px・JPEGに縮めて media/snowfund/live/ に置き、photos.json に追記する。
"""
import json
import subprocess
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIVE = ROOT / 'media' / 'snowfund' / 'live'
MANIFEST = LIVE / 'photos.json'
ALT = {'park': 'ボランティアのみなさんが雪を夕陽公園へ運ぶ様子', 'play': '雪の広場で遊ぶ子どもたち'}


def size(path):
    out = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', str(path)], capture_output=True, text=True, check=True).stdout
    vals = [int(line.split(':')[1]) for line in out.splitlines() if 'pixel' in line]
    return vals[0], vals[1]


def main():
    if len(sys.argv) < 3 or sys.argv[1] not in ALT:
        sys.exit(__doc__)
    slot, files = sys.argv[1], sys.argv[2:]
    data = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {'park': [], 'play': []}
    if files == ['--clear']:
        data[slot] = []
    else:
        stamp = datetime.now().strftime('%m%d%H%M%S')
        for i, src in enumerate(files, 1):
            name = f'{slot}-{stamp}-{i:02d}.jpg'
            out = LIVE / name
            subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '65', '-Z', '1200', src, '--out', str(out)], capture_output=True, check=True)
            w, h = size(out)
            data[slot].append({'src': name, 'alt': ALT[slot], 'width': w, 'height': h})
            print(f'追加: {name} ({w}x{h}, {out.stat().st_size // 1024}KB)')
    MANIFEST.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    print(f'{slot}: {len(data[slot])}枚')


if __name__ == '__main__':
    main()
