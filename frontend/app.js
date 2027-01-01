const topicButtons = document.querySelectorAll('.topic-btn');

topicButtons.forEach(button => {
  button.addEventListener('click', () => {
    const menuItem = button.parentElement;
    menuItem.classList.toggle('active');
  });
});
