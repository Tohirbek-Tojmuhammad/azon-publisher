import sys, subprocess, numpy as np
# env.py raw rawstart a b : print 50ms RMS dB profile (abs times)
f, rs, a, b = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4])
raw = subprocess.run(["ffmpeg","-v","error","-ss",str(a-rs),"-to",str(b-rs),"-i",f,"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(float)/32768; n=800
out=[]
for i in range(len(x)//n):
    db = 20*np.log10(np.sqrt(np.mean(x[i*n:(i+1)*n]**2))+1e-9)
    out.append(f"{a+i*.05:.2f}:{int(db)}")
print(" ".join(out))
