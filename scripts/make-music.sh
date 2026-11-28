#!/usr/bin/env bash
set -e
cd "$(dirname "$0")/.."
python3 scripts/make-music.py
ffmpeg -y -loglevel error -i public/music.wav -b:a 192k public/music.mp3
rm public/music.wav
