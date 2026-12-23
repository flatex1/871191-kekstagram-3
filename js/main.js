import './image-editor.js';
import './form.js';
import { renderPictures } from './pictures.js';
import { getData } from './api.js';
import { showDataError } from './messages.js';
import { initFilters } from './filters.js';

getData().then((photos) => {
  renderPictures(photos);
  initFilters(photos);
}).catch(showDataError);
