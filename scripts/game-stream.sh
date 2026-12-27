#!/bin/bash
# Render the phone stream from a final trailer already in the game library.
# Example   bash scripts/game-stream.sh samurai-legends
# For a separately pinned library, pass its MP4 path as the second argument.
set -euo pipefail
cd "$(dirname "$0")/.."
game=${1:?Supply the game page name without .html}
[[ "$game" =~ ^[a-z-]+$ && -f "$game.html" ]] || exit 1
source="media/$game/trailer.mp4"
if [[ "$game" == above-the-shadows ]]; then source="media/$game/trailer/$game.mp4"; fi
dest=media/mobile-trailers/stream
mkdir -p "$dest"
ffmpeg -v error -y -i "${2:-$source}" -map 0:v:0 -map 0:a:0 \
  -vf 'scale=854:480:flags=lanczos,setsar=1' -c:v libx264 -preset veryfast -threads 7 -crf 23 \
  -maxrate 1230k -bufsize 1470k -pix_fmt yuv420p -force_key_frames 'expr:gte(t,n_forced*1.5)' \
  -sc_threshold 0 -c:a aac -b:a 108k -f hls -hls_time 1.5 -hls_playlist_type vod \
  -hls_segment_type fmp4 -hls_flags single_file+independent_segments \
  -hls_segment_filename "$dest/$game.mp4" "$dest/$game.m3u8"
