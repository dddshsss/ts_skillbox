const fileInput = document.getElementById('fileInput');
const image = document.getElementById('image');
const cropBtn = document.getElementById('cropBtn');
const downloadBtn = document.getElementById('downloadBtn');
const preview = document.getElementById('preview');
const result = document.getElementById('result');

let cropper = null;
let croppedBlob = null;

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  // ВОТ ОН - ЛИМИТ 300 КБ
  if (file.size > 300 * 1024) {
    alert('Файл больше 300 Кб! Выбери картинку поменьше.');
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    image.style.display = 'block';
    image.onload = () => {
      if (cropper) cropper.destroy();
      cropper = new Cropper(image, {
        viewMode: 1,
        autoCropArea: 0.8,
        background: false,
      });
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);

  result.classList.add('hidden');
});

cropBtn.addEventListener('click', () => {
  if (!cropper) return alert('Сначала загрузи фото');
  const canvas = cropper.getCroppedCanvas();
  canvas.toBlob(blob => {
    croppedBlob = blob;
    preview.src = URL.createObjectURL(blob);
    result.classList.remove('hidden');
    window.scrollTo({top:0,behavior:'smooth'});
  }, 'image/png');
});

downloadBtn.addEventListener('click', () => {
  if (!croppedBlob) return alert('Сначала нажми Crop image');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(croppedBlob);
  a.download = 'cropped.png';
  a.click();
});