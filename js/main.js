import './image-editor.js';
import './form.js';
import { renderPictures } from './pictures.js';
import { getData } from './api.js';
import { showDataError } from './messages.js';

getData().then(renderPictures).catch(showDataError);
