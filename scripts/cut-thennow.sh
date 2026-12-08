#!/bin/bash
set -e
OLD="scale=1920:1440:flags=lanczos,crop=1920:1080,hue=s=0,eq=contrast=1.18:brightness=-0.03,noise=alls=14:allf=t+u,vignette=PI/4,fps=30,format=yuv420p"
# Modern footage: slight push-in (hides channel bugs in corners), cooler and a little desaturated, cinematic contrast.
NEW="scale=2112:1188:flags=lanczos,crop=1920:1080,eq=contrast=1.08:saturation=0.78:brightness=-0.02,colorbalance=bs=0.04:rs=-0.02,vignette=PI/5,fps=30,format=yuv420p"
SIM="scale=1920:1080:flags=lanczos,fps=30,format=yuv420p"
CINE="../cine"
rm -rf seg2 && mkdir seg2
n=0
cut() { n=$((n+1)); ffmpeg -y -loglevel error -ss "$2" -i "$1" -t "$3" -vf "$4" -an -c:v libx264 -crf 16 -preset fast seg2/$(printf %02d $n).mp4; echo "$n $1 $2 $3"; }
cut src/machine-master-1941.mp4 261.5 2.0 "$OLD"
cut src/elektro-1939.mp4 50 2.2 "$OLD"
cut src/hands-1944.mp4 119 1.8 "$OLD"
cut src/machine-master-1941.mp4 297 1.8 "$OLD"
cut src/elektro-1939.mp4 137 2.4 "$OLD"
cut src/machine-master-1941.mp4 337 1.8 "$OLD"
cut src/hands-1944.mp4 109 1.8 "$OLD"
cut src/machine-master-1941.mp4 364 1.2 "$OLD,fade=t=out:st=0.7:d=0.5"
cut dv/504622.mp4 38 2.0 "$NEW,fade=t=in:st=0:d=0.4"
cut dv/1023602.mp4 69 2.0 "$NEW"
cut dv/1023602.mp4 251 1.8 "$NEW"
cut dv/1017744.mp4 54 1.8 "$NEW"
cut dv/424249.mp4 75.5 2.2 "$NEW"
cut dv/974187.mp4 11 2.4 "scale=2208:1242:flags=lanczos,crop=1920:1080:40:40,eq=contrast=1.08:saturation=0.78:brightness=-0.02,colorbalance=bs=0.04:rs=-0.02,vignette=PI/5,fps=30,format=yuv420p"
cut dv/900815.mp4 25 2.0 "$NEW"
cut dv/900815.mp4 120 2.0 "$NEW"
cut dv/1031850.mp4 74 2.0 "$NEW"
cut $CINE/seg-panda-macro.mp4 2 3.5 "$SIM,fade=t=in:st=0:d=0.3"
cut $CINE/seg-g1.mp4 2.5 3.0 "$SIM"
cut $CINE/seg-cf2.mp4 2 3.5 "$SIM,fade=t=out:st=2.9:d=0.6"
(cd seg2 && ls *.mp4 | sed "s/^/file /" > list.txt)
ffmpeg -y -loglevel error -f concat -safe 0 -i seg2/list.txt -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart -an thennow.mp4
ffmpeg -y -loglevel error -i thennow.mp4 -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 -an thennow.webm
ffprobe -v error -show_entries format=duration -of csv=p=0 thennow.mp4; ls -la thennow.* | awk '{print $5,$9}'
