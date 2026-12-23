const showMessage = (type) => {
  const message = document.querySelector(`#${type}`).content.firstElementChild.cloneNode(true);
  const controller = new AbortController();
  const closeMessage = () => {
    message.remove();
    controller.abort();
  };
  const onKeydown = (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopImmediatePropagation();
      closeMessage();
    }
  };
  message.querySelector(`.${type}__button`).addEventListener('click', closeMessage);
  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onKeydown, { capture: true, signal: controller.signal });
  document.body.append(message);
};

const showDataError = () => {
  const message = document.querySelector('#data-error').content.firstElementChild.cloneNode(true);
  document.body.append(message);
  setTimeout(() => message.remove(), 5000);
};

export { showMessage, showDataError };
