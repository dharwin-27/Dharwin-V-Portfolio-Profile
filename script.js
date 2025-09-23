(function(){
  const root = document.documentElement;
  const colorPicker = document.getElementById('colorPicker');
  const cycleBtn = document.getElementById('cycleBtn');
  const avatarPreview = document.getElementById('avatarPreview');
  const uploadImage = document.getElementById('uploadImage');
  const downloadBtn = document.getElementById('downloadBtn');

  function setPrimary(hex){
    root.style.setProperty('--primary', hex);
    const accent = chroma(hex).set('hsl.h', '+20').brighten(0.6).hex();
    root.style.setProperty('--accent', accent);
  }

  const palettes = ['#ff6b6b','#f97316','#06b6d4','#10b981','#8b5cf6','#ec4899'];
  let cycleIndex = 0;

  colorPicker.addEventListener('input', (e) => {
    setPrimary(e.target.value);
  });

  cycleBtn.addEventListener('click', () => {
    cycleIndex = (cycleIndex + 1) % palettes.length;
    colorPicker.value = palettes[cycleIndex];
    setPrimary(palettes[cycleIndex]);
  });

  uploadImage.addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if(!f) return;
    const reader = new FileReader();
    reader.onload = function(ev){
      avatarPreview.innerHTML = '';
      const img = document.createElement('img');
      img.src = ev.target.result;
      avatarPreview.appendChild(img);
    }
    reader.readAsDataURL(f);
  });

  window.chroma = function(hex){
    function hexToHsl(hex){
      hex = hex.replace('#','');
      let r = parseInt(hex.substring(0,2),16)/255;
      let g = parseInt(hex.substring(2,4),16)/255;
      let b = parseInt(hex.substring(4,6),16)/255;
      const max = Math.max(r,g,b), min = Math.min(r,g,b);
      let h,s,l = (max+min)/2;
      if(max==min){h=s=0;} else {
        const d = max-min;
        s = l>0.5 ? d/(2-max-min) : d/(max+min);
        switch(max){
          case r: h = (g-b)/d + (g<b?6:0); break;
          case g: h = (b-r)/d + 2; break;
          case b: h = (r-g)/d + 4; break;
        }
        h /= 6;
      }
      return {h:h*360,s:l? (s*100):0,l:l*100};
    }
    function hslToHex(h,s,l){
      s/=100; l/=100;
      const k = n => (n+ h/30) % 12;
      const a = s * Math.min(l,1-l);
      const f = n => {
        const t = l - a * Math.max(Math.min(k(n)-3,9-k(n),1),-1);
        return Math.round(255 * t).toString(16).padStart(2,'0');
      };
      return '#'+ f(0)+f(8)+f(4);
    }
    const hsl = hexToHsl(hex);
    return {
      set: function(prop, delta){
        if(prop === 'hsl.h'){
          const sign = delta[0];
          const val = parseFloat(delta.slice(1));
          const newH = (hsl.h + (sign === '+' ? val : -val)) % 360;
          hsl.h = newH;
        }
        return this;
      },
      brighten: function(amount){
        hsl.l = Math.min(100, hsl.l + amount*6);
        return this;
      },
      hex: function(){ return hslToHex(hsl.h, hsl.s, hsl.l); }
    };
  };

  setPrimary(colorPicker.value);
})();




(function(){
  const avatar = document.querySelector('#avatarPreview img');
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const closeBtn = document.getElementById('closeModal');

  if (avatar) {
    avatar.style.cursor = "pointer";
    avatar.addEventListener('click', () => {
      modal.style.display = "flex";
      modalImg.src = avatar.src;
    });
  }

  closeBtn.addEventListener('click', () => {
    modal.style.display = "none";
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
})();
