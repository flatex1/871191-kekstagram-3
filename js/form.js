import { sendData } from './api.js';
import { showMessage } from './messages.js';

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const preview = form.querySelector('.img-upload__preview img');
const effectPreviews = form.querySelectorAll('.effects__preview');
const initialPreview = preview.src;
let previewUrl = '';
const overlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const hashtags = form.querySelector('.text__hashtags');
const description = form.querySelector('.text__description');
const pristine = new window.Pristine(form, { classTo: 'img-upload__field-wrapper', errorClass: 'img-upload__field-wrapper--error', errorTextParent: 'img-upload__field-wrapper' });
const getTags = (value) => value.trim() ? value.trim().split(/\s+/) : [];
pristine.addValidator(hashtags, (value) => getTags(value).length <= 5, 'Не более пяти хештегов');
pristine.addValidator(hashtags, (value) => getTags(value).every((tag) => /^#[a-zа-яё0-9]{1,19}$/i.test(tag)), 'Неверный формат хештега');
pristine.addValidator(hashtags, (value) => {
  const tags = getTags(value).map((tag) => tag.toLowerCase()); return new Set(tags).size === tags.length;
}, 'Хештеги не должны повторяться');
pristine.addValidator(description, (value) => value.length <= 140, 'Не более 140 символов');

const closeForm = () => {
  overlay.classList.add('hidden'); document.body.classList.remove('modal-open'); form.reset(); pristine.reset();
  URL.revokeObjectURL(previewUrl);
  preview.src = initialPreview;
  effectPreviews.forEach((element) => {
    element.style.backgroundImage = '';
  });
};
fileInput.addEventListener('change', () => {
  if (!fileInput.files.length) {
    return;
  }
  overlay.classList.remove('hidden'); document.body.classList.add('modal-open');
  URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(fileInput.files[0]);
  preview.src = previewUrl;
  effectPreviews.forEach((element) => {
    element.style.backgroundImage = `url(${previewUrl})`;
  });
});
cancelButton.addEventListener('click', (evt) => {
  evt.preventDefault(); closeForm();
});
document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape' && !overlay.classList.contains('hidden') && evt.target !== hashtags && evt.target !== description) {
    evt.preventDefault(); closeForm();
  }
});
const submitButton = form.querySelector('.img-upload__submit');
form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  if (!pristine.validate()) {
    return;
  }
  submitButton.disabled = true;
  try {
    await sendData(new FormData(form));
    closeForm();
    showMessage('success');
  } catch {
    showMessage('error');
  } finally {
    submitButton.disabled = false;
  }
});
