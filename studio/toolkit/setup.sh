#!/usr/bin/env bash
# Project-local toolchain, no global skill registration, no updates to previous outputs.
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$PWD"; R="$ROOT/runtime"
case "${1:-}" in ""|--speech) ;; *) echo "usage: bash setup.sh [--speech]" >&2; exit 2 ;; esac
command -v python3 >/dev/null; command -v node >/dev/null; command -v npm >/dev/null; command -v ffmpeg >/dev/null
mkdir -p "$R/collections" "$R/cache" "$R/config" "$R/data"
python3 - <<'PY'
from pathlib import Path, PurePosixPath
import zipfile, hashlib
root=Path.cwd()
archives=[["barty-motion-graphics.zip","5e83747789fdbca1ca31f430547d16b74db35ad11c030316902040d7a61e16ae"],["ffmpeg-skill.zip","2b3386fa11aea7e8aac1e2eff58e5c96e3ca2edcfd8600ee188912af3976b397"],["iart-motion-skills.zip","5224b36b5635203b09b6cb0f372236fca90a2e81fb5b9b71492d4e13a714491c"],["openai-whisper.zip","adf2f08146410fb43a3aab8737e4c41dea92a34eb68c3df353b5c5a007003ba1"],["threejs-skills.zip","c3af6d1cae80c3fd6213c26d715667c62ee5f8c99857fbbfa124a49cf5dfe0cb"]]
for name, digest in archives:
    src=root/name
    if hashlib.sha256(src.read_bytes()).hexdigest()!=digest: raise SystemExit(f"checksum mismatch: {name}")
    dest=root/'runtime'/'collections'/src.stem
    if dest.exists():
        if (dest/'.source.sha256').is_file() and (dest/'.source.sha256').read_text().strip()==digest:
            print("already prepared",src.stem); continue
        raise SystemExit(f"destination exists with different contents: {dest}")
    dest.mkdir()
    with zipfile.ZipFile(src) as z:
        if z.testzip() is not None: raise SystemExit(f"bad archive: {name}")
        for f in z.infolist():
            p=PurePosixPath(f.filename)
            if p.is_absolute() or '..' in p.parts or ((f.external_attr>>16)&0o170000)==0o120000:
                raise SystemExit(f"unsafe entry: {f.filename}")
        z.extractall(dest)
    (dest/'.source.sha256').write_text(digest+'\n')
    print("prepared",src.stem)
PY
cp package.json package-lock.json "$R/"
cd "$R"
npm ci --ignore-scripts --no-audit --no-fund --cache "$R/cache/npm"
export XDG_CACHE_HOME="$R/cache" XDG_CONFIG_HOME="$R/config" XDG_DATA_HOME="$R/data" FFMPEG_SKILL_CACHE="$R/cache/ffmpeg-skill" FFMPEG_SKILL_MODELS="$R/models"
./node_modules/.bin/ffmpeg-skill doctor
node --input-type=module -e 'import * as THREE from "three"; console.log("Three.js r"+THREE.REVISION)'
if [[ "${1:-}" == "--speech" ]]; then
    ./node_modules/.bin/ffmpeg-skill setup speech --model small
    ./node_modules/.bin/ffmpeg-skill doctor
fi
echo "Ready: $R"
