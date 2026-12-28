#!/bin/sh
# 모델 원본(b3d_src/<id>.json: export.mjs → clean.py 결과)과 텍스처(png 폴더)에서 게임용 b3d/ 를 다시 만든다: sh build_models.sh <텍스처 폴더>
set -e; cd "$(dirname "$0")"
python3 pack_clips.py clip_table.json b3d_src/clips.json
python3 cloth.py b3d_src "$1" mj bh & python3 cloth.py b3d_src "$1" ng mask & wait
node pack_models.mjs b3d_src ../b3d mj bh ng mask
