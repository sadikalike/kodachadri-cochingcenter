// gl1.png ನಿಂದ gl19.png ವರೆಗೆ ಫೋಟೋಗಳ ಲಿಸ್ಟ್
export const galleryImages = Array.from({ length: 26 }, (_, i) => ({
  id: i + 1,
  src: `/gl${i + 1}.png`,
  alt: `Kodachadri Academy Gallery Image ${i + 1}`
}));