// ====== EDITABLE CONTENT - CUSTOMIZE HERE ======

interface Config {
  herName: string;
  images: string[];
  messages: string[];
  galleryTitle: string;
  finalMessage: string;
  footerText: string;
}

export const config: Config = {
  // Her name (will appear with typing animation)
  herName: "Syeda Armana Batool Rizvi",

  // Your 4 photos
  // Option 1: Place images in /public folder and use: "/photo1.jpg"
  // Option 2: Use direct URLs: "https://..."
  images: [
    "/img1.JPG",
    "/img2.jpg", 
    "/img3.JPG",
    "/img4.png"
  ],

  // Your 4 romantic messages (one for each card back)
  messages: [
    "Sambhal lunga\nTum jaisi ho vaisi hi raho, Sambhal lunga.\nHar baat pe muskura dena,\nTeri muskaan ke piche tera dukh Jaan lunga. Teri har khamoshi ke piche ke fasale pehchan lunga. Tera sare dukh smjh ke tuzhe samjhane ke alava smj lunga. Tere andar ke khalipan ko har khushi se bhar dunga, Badale mai thoda muskurana.\nJo puchana ho vo bezhizhak puchana, Tum Jaisi ho vaisi hi rehna sambhal lunga.",
    "The first day we made was the best day of my life. I know I forgot the days, but baby, I love you a lot. 💖",
    "I love spending time with you  every moment feels special. I'll always remember the way you walked with me to Softswirl; it's one of my favorite memories. I truly cherish that moment, baby. 💕",
    "Haha, I made it with Gemini, but honestly, I really want us to create these moments ourselves. And we will  regularly. In shaa Allah, we'll keep making beautiful memories together at every moment of our lives."
  ],

  // Gallery section title
  galleryTitle: "Our Beautiful Moments 💕",

  // Final message (her name will be added automatically)
  finalMessage: "You are my forever,",

  // Footer text
  footerText: "Made with ❤️ for"
};