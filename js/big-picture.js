const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const shownCount = bigPicture.querySelector('.social__comment-shown-count');
const totalCount = bigPicture.querySelector('.social__comment-total-count');
const commentsList = bigPicture.querySelector('.social__comments');
const caption = bigPicture.querySelector('.social__caption');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

closeButton.addEventListener('click', closeBigPicture);
document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape' && !bigPicture.classList.contains('hidden')) {
    evt.preventDefault();
    closeBigPicture();
  }
});

const createComment = ({ avatar, name, message }) => {
  const item = document.createElement('li');
  item.classList.add('social__comment');
  const image = document.createElement('img');
  image.classList.add('social__picture');
  image.src = avatar;
  image.alt = name;
  image.width = 35;
  image.height = 35;
  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = message;
  item.append(image, text);
  return item;
};

const COMMENTS_PER_PAGE = 5;
let currentComments = [];
let shownComments = 0;

const renderNextComments = () => {
  const nextComments = currentComments.slice(shownComments, shownComments + COMMENTS_PER_PAGE);
  commentsList.append(...nextComments.map(createComment));
  shownComments += nextComments.length;
  shownCount.textContent = shownComments;
  commentsLoader.classList.toggle('hidden', shownComments >= currentComments.length);
};

commentsLoader.addEventListener('click', renderNextComments);

const openBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCount.textContent = photo.likes;
  totalCount.textContent = photo.comments.length;
  caption.textContent = photo.description;
  currentComments = photo.comments;
  shownComments = 0;
  commentsList.replaceChildren();
  commentCount.classList.remove('hidden');
  renderNextComments();
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

export { openBigPicture };
