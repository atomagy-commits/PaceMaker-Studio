#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p runtime/model/audio_tokenizer
cd runtime
rev=cf79d796cc8861042f2f1b2f909c0fb738eab316
if [ ! -d VoiceStudio ]; then
  curl -fLSs --retry 3 "https://codeload.github.com/debpalash/VoiceStudio/zip/$rev" -o source.zip
  unzip -q source.zip
  mv "VoiceStudio-$rev" VoiceStudio
fi
(cd VoiceStudio && uv sync --frozen --group cpu --no-default-groups --python 3.12)
cd model
while read -r hash file; do
  if ! echo "$hash  $file" | sha256sum -c --status; then
    curl -fsSL --retry 3 "https://huggingface.co/k2-fsa/OmniVoice/resolve/3fc979d1cd72492cd679c5ac2611e0d7ac047ba1/$file" -o "$file.part"
    echo "$hash  $file.part" | sha256sum -c -
    mv "$file.part" "$file"
  fi
done < ../../model.sha256
sha256sum -c ../../model.sha256
