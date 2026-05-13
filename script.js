window.onload = function () {
  const answers = [
    "Without a doubt.",
    "You must see for yourself.",
    "Yes!",
    "It must be so.",
    "I can't say for sure.",
    "I am not allowed to say...",
    "Ask again later.",
    "The stars say no.",
    "Absolutely!"
  ];

  window.shake = function () {
    const ball = document.getElementById('ball');
    ball.classList.remove('shaking');
    void ball.offsetWidth;
    ball.classList.add('shaking');
    const num = Math.floor(Math.random() * 9) + 1;
    document.getElementById('num').textContent = num;
    document.getElementById('answer').textContent = answers[num - 1];
    setTimeout(() => ball.classList.remove('shaking'), 500);
  };
};