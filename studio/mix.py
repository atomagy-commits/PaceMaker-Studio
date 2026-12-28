import numpy as np,subprocess as sp
r=48000
a=np.frombuffer(sp.check_output('ffmpeg -v error -i source/*.mp4 -ac 2 -ar 48000 -f f32le -',shell=True),np.float32).reshape(-1,2)[:345600]
b=np.zeros((480000,2))
n=int(r*3.59)
b[:n]=a[:n]; b[n+134400:]=a[n:]
b[n-1800:n]*=np.linspace(1,0,1800)[:,None]; b[n+134400:n+136200]*=np.linspace(0,1,1800)[:,None]
rng=np.random.default_rng(42)
for start in (3.45,6.54):
 t=np.arange(20640)/r
 w=np.convolve(rng.normal(size=len(t)),np.ones(27)/27,'same')*.21*np.sin(np.pi*t/.43)**4
 w+=.16*np.sin(2*np.pi*(98*t-78*t*t))*np.exp(-((t-.186)/.076)**2)
 i=int(start*r);b[i:i+len(w)]+=w[:,None]
for j in range(8):
 t=np.arange(5800)/r
 i=int((3.91+j/3.04)*r)
 w=(.09*np.sin(2*np.pi*(177*t-350*t*t))+.042*rng.normal(size=len(t)))*np.exp(-t*51)*np.minimum(1,t*900)
 b[i:i+len(w)]+=w[:,None]
b.astype('f').tofile('a.raw')
