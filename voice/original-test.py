import torch,soundfile as sf
from omnivoice.models.omnivoice import OmniVoice
torch.set_num_threads(5)
m=OmniVoice.from_pretrained('../model',device_map='cpu',dtype=torch.float32)
print('loaded')
ref='Меня зовут Артём. Я марафонец, который каждый день становится немного лучше. Моя цель — пробежать марафон быстрее двух часов пятнадцати минут. И это только начало.'
for lang,txt in [('ru','Сегодня по плану лёгкая пробежка. Десять километров в спокойном темпе.'),('en','Today is an easy run. Ten kilometers at a comfortable pace.')]:
 a=m.generate(text=txt,language=lang,ref_audio='../Artem.wav',ref_text=ref,num_step=18,seed=13)
 sf.write('../Artem-'+lang+'.wav',a[0].reshape(-1),24000)
 print(lang)
