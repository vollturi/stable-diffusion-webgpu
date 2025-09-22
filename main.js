import { pipeline } from 'https://cdn.jsdelivr.net/npm/@xenova/transformers/dist/transformers.min.js';

const promptInput = document.getElementById('prompt');
const generateBtn = document.getElementById('generateBtn');
const resultImg = document.getElementById('result');

let stableDiffusion;

async function init() {
  stableDiffusion = await pipeline('text-to-image', 'Xenova/stable-diffusion', { 
    progress_callback: (p) => console.log(`Loading: ${Math.round(p*100)}%`) 
  });
  console.log('Model loaded!');
}

generateBtn.addEventListener('click', async () => {
  const prompt = promptInput.value;
  if (!prompt || !stableDiffusion) return;
  generateBtn.disabled = true;
  generateBtn.innerText = 'Generating...';

  const output = await stableDiffusion(prompt, { width: 512, height: 512 });
  resultImg.src = output.images[0];

  generateBtn.disabled = false;
  generateBtn.innerText = 'Generate Image';
});

init();