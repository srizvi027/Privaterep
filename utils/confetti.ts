export const triggerConfetti = (): void => {
  const confettiCount: number = 50;
  const colors: string[] = ['#ff0066', '#ff3385', '#ff6699', '#ffb3cc'];
  
  for (let i = 0; i < confettiCount; i++) {
    setTimeout(() => {
      const confetti: HTMLDivElement = document.createElement('div');
      confetti.className = 'confetti-piece';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 0.5 + 's';
      document.body.appendChild(confetti);
      
      setTimeout(() => confetti.remove(), 3000);
    }, i * 30);
  }
};