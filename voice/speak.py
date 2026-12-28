"""Run with the VoiceStudio Python environment after setup.sh."""
import argparse, os, sys
from pathlib import Path
base = Path(__file__).resolve().parent
runtime = base / "runtime"
os.environ["HF_HUB_OFFLINE"] = "1"
sys.path.insert(0, str(runtime / "VoiceStudio"))
parser = argparse.ArgumentParser()
parser.add_argument("language", choices=["ru","en"])
parser.add_argument("text")
parser.add_argument("output", type=Path)
args = parser.parse_args()
if args.output.suffix.lower() != ".wav" or args.output.exists() or not args.text.strip():
    parser.error("Provide text and a new WAV path")
import soundfile as sf
import torch
from omnivoice.models.omnivoice import OmniVoice
torch.set_num_threads(5)
model = OmniVoice.from_pretrained(str(runtime/"model"), device_map="cpu", dtype=torch.float32)
audio = model.generate(text=args.text, language=args.language,
    ref_audio=str(base/"Artem.wav"), ref_text=(base/"reference.txt").read_text(encoding="utf-8").strip(),
    num_step=18, seed=13)
sf.write(str(args.output), audio[0].reshape(-1), 24000, subtype="PCM_16")
