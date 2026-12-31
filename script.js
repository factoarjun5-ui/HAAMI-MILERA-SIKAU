const modal = document.querySelector('#modal');
const priceLabels = {
  ringtone: { en: 'NPR 10', ne: 'रु २९' },
  aangan: { en: 'NPR 10', ne: 'रु १००' },
  haveli: { en: 'NPR 10', ne: 'रु १००' },
  night: { en: 'NPR 10', ne: 'रु १००' },
  combo: { en: 'NPR 60', ne: 'रु ३००' }
};
const productLabels = {
  ringtone: { en: 'Jaggi Brass Band ringtone', ne: 'Jaggi Brass Band रिङटोन' },
  aangan: { en: 'Aangan Style', ne: 'Aangan Style' },
  haveli: { en: 'Laal Haveli Style', ne: 'Laal Haveli Style' },
  night: { en: 'Night Story Style', ne: 'Night Story Style' },
  combo: { en: 'Combo: all three styles', ne: 'कम्बो: तीनवटै स्टाइल' }
};
let currentLanguage = 'ne';
let selectedProduct = 'ringtone';
let playing = false;

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll('.lang').forEach(button => {
    button.classList.toggle('active', button.dataset.lang === language);
  });
  document.querySelectorAll('[data-en][data-ne]').forEach(element => {
    const value = element.dataset[language];
    if (value !== undefined) element.textContent = value;
  });
  document.querySelectorAll('[data-en-placeholder][data-ne-placeholder]').forEach(element => {
    element.placeholder = element.dataset[`${language}Placeholder`];
  });
  if (modal.classList.contains('show')) {
    document.querySelector('#modal-price').textContent = priceLabels[selectedProduct][currentLanguage];
  }
}

document.querySelectorAll('.lang').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

function openCheckout(product) {
  selectedProduct = product;
  document.querySelector('#modal-price').textContent = priceLabels[product]?.[currentLanguage] || priceLabels.ringtone[currentLanguage];
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.querySelector('.close').focus();
}

document.querySelectorAll('[data-buy]').forEach(button => {
  button.addEventListener('click', () => openCheckout(button.dataset.buy));
});

function closeModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
}
document.querySelectorAll('.close, .close-action').forEach(button => button.addEventListener('click', closeModal));
modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
});

function openWhatsApp(message) {
  const url = `https://wa.me/9779746591390?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

document.querySelectorAll('[data-payment]').forEach(button => {
  button.addEventListener('click', () => {
    const method = button.dataset.payment === 'esewa' ? 'eSewa' : 'Khalti';
    const product = productLabels[selectedProduct][currentLanguage];
    const price = priceLabels[selectedProduct][currentLanguage];
    const message = currentLanguage === 'ne'
      ? `नमस्ते, म ${product} (${price}) किन्न चाहन्छु। कृपया ${method} बाट भुक्तानी गर्ने विवरण पठाइदिनुहोस्।`
      : `Hello, I would like to buy ${product} (${price}). Please send me the ${method} payment details.`;
    openWhatsApp(message);
  });
});

const playButton = document.querySelector('#play');
playButton.addEventListener('click', () => {
  playing = !playing;
  playButton.textContent = playing ? 'Ⅱ' : '▶';
  document.querySelector('#playtext').textContent = playing
    ? (currentLanguage === 'ne' ? 'डेमो प्रिभ्यू (अडियो फाइल जोडिएको छैन)' : 'Preview demo (no audio file connected)')
    : (currentLanguage === 'ne' ? 'पहिले सुन्नुहोस्' : 'Listen first');
  if (playing) {
    window.setTimeout(() => {
      playing = false;
      playButton.textContent = '▶';
      document.querySelector('#playtext').textContent = currentLanguage === 'ne' ? 'पहिले सुन्नुहोस्' : 'Listen first';
    }, 2500);
  }
});

document.querySelector('#lookup').addEventListener('submit', event => {
  event.preventDefault();
  const reference = event.currentTarget.querySelector('input').value.trim();
  if (!reference) return;
  const message = currentLanguage === 'ne'
    ? `नमस्ते, मेरो अर्डर/भुक्तानी रेफरेन्स ${reference} हो। कृपया मेरो डाउनलोडबारे सहयोग गर्नुहोस्।`
    : `Hello, my order/payment reference is ${reference}. Please help me find my download.`;
  document.querySelector('#lookup-result').textContent = currentLanguage === 'ne'
    ? 'WhatsApp मा तपाईंको अर्डर रेफरेन्स पठाउन नयाँ ट्याब खोलिएको छ।'
    : 'A new tab is opening so you can send your order reference on WhatsApp.';
  openWhatsApp(message);
});

const styleGrid = document.querySelector('#style-grid');
document.querySelectorAll('[data-scroll]').forEach(button => {
  button.addEventListener('click', () => {
    const direction = button.dataset.scroll === 'right' ? 1 : -1;
    styleGrid.scrollBy({ left: direction * Math.max(260, styleGrid.clientWidth * 0.8), behavior: 'smooth' });
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
setLanguage('ne');
