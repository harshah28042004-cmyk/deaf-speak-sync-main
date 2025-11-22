// Comprehensive translation mapping for ASL signs and common words
export const translations: Record<string, { en: string; kn: string; hi?: string }> = {
  // ASL Alphabet (A-Z)
  a: { en: 'A', kn: 'ಎ', hi: 'ए' },
  b: { en: 'B', kn: 'ಬಿ', hi: 'बी' },
  c: { en: 'C', kn: 'ಸಿ', hi: 'सी' },
  d: { en: 'D', kn: 'ಡಿ', hi: 'डी' },
  e: { en: 'E', kn: 'ಇ', hi: 'ई' },
  f: { en: 'F', kn: 'ಎಫ್', hi: 'एफ' },
  g: { en: 'G', kn: 'ಜಿ', hi: 'जी' },
  h: { en: 'H', kn: 'ಎಚ್', hi: 'एच' },
  i: { en: 'I', kn: 'ಐ', hi: 'आई' },
  j: { en: 'J', kn: 'ಜೆ', hi: 'जे' },
  k: { en: 'K', kn: 'ಕೆ', hi: 'के' },
  l: { en: 'L', kn: 'ಎಲ್', hi: 'एल' },
  m: { en: 'M', kn: 'ಎಮ್', hi: 'एम' },
  n: { en: 'N', kn: 'ಎನ್', hi: 'एन' },
  o: { en: 'O', kn: 'ಓ', hi: 'ओ' },
  p: { en: 'P', kn: 'ಪಿ', hi: 'पी' },
  q: { en: 'Q', kn: 'ಕ್ಯೂ', hi: 'क्यू' },
  r: { en: 'R', kn: 'ಆರ್', hi: 'आर' },
  s: { en: 'S', kn: 'ಎಸ್', hi: 'एस' },
  t: { en: 'T', kn: 'ಟಿ', hi: 'टी' },
  u: { en: 'U', kn: 'ಯೂ', hi: 'यू' },
  v: { en: 'V', kn: 'ವಿ', hi: 'वी' },
  w: { en: 'W', kn: 'ಡಬ್ಲ್ಯೂ', hi: 'डब्ल्यू' },
  x: { en: 'X', kn: 'ಎಕ್ಸ್', hi: 'एक्स' },
  y: { en: 'Y', kn: 'ವೈ', hi: 'वाई' },
  z: { en: 'Z', kn: 'ಜೆಡ್', hi: 'जेड' },

  // Numbers
  '1': { en: '1', kn: '೧', hi: '१' },
  '2': { en: '2', kn: '೨', hi: '२' },
  '3': { en: '3', kn: '೩', hi: '३' },
  '4': { en: '4', kn: '೪', hi: '४' },
  '5': { en: '5', kn: '೫', hi: '५' },

  // Common Words and Phrases
  hello: { en: 'Hello', kn: 'ನಮಸ್ಕಾರ', hi: 'नमस्ते' },
  'thank you': { en: 'Thank you', kn: 'ಧನ್ಯವಾದ', hi: 'धन्यवाद' },
  please: { en: 'Please', kn: 'ದಯವಿಟ್ಟು', hi: 'कृपया' },
  help: { en: 'Help', kn: 'ಸಹಾಯ', hi: 'मदद' },
  family: { en: 'Family', kn: 'ಕುಟುಂಬ', hi: 'परिवार' },
  love: { en: 'Love', kn: 'ಪ್ರೀತಿ', hi: 'प्यार' },
  good: { en: 'Good', kn: 'ಒಳ್ಳೆಯದು', hi: 'अच्छा' },
  bad: { en: 'Bad', kn: 'ಕೆಟ್ಟದು', hi: 'बुरा' },
  stop: { en: 'Stop', kn: 'ನಿಲ್ಲಿ', hi: 'रुकें' },

  // Emergency and Important Words
  emergency: { en: 'Emergency', kn: 'ತುರ್ತು', hi: 'आपातकाल' },
  hospital: { en: 'Hospital', kn: 'ಆಸ್ಪತ್ರೆ', hi: 'अस्पताल' },
  doctor: { en: 'Doctor', kn: 'ವೈದ್ಯ', hi: 'डॉक्टर' },
  police: { en: 'Police', kn: 'ಪೋಲೀಸ್', hi: 'पुलिस' },
  fire: { en: 'Fire', kn: 'ಬೆಂಕಿ', hi: 'आग' },
  water: { en: 'Water', kn: 'ನೀರು', hi: 'पानी' },
  food: { en: 'Food', kn: 'ಆಹಾರ', hi: 'खाना' },
  bathroom: { en: 'Bathroom', kn: 'ಶೌಚಾಲಯ', hi: 'बाथरूम' },

  // Daily Communication
  yes: { en: 'Yes', kn: 'ಹೌದು', hi: 'हाँ' },
  no: { en: 'No', kn: 'ಇಲ್ಲ', hi: 'नहीं' },
  sorry: { en: 'Sorry', kn: 'ಕ್ಷಮಿಸಿ', hi: 'माफ़ कीजिए' },
  friend: { en: 'Friend', kn: 'ಸ್ನೇಹಿತ', hi: 'दोस्त' },
  happy: { en: 'Happy', kn: 'ಸಂತೋಷ', hi: 'खुश' },
  sad: { en: 'Sad', kn: 'ದುಃಖ', hi: 'दुखी' },
  tired: { en: 'Tired', kn: 'ಅಲಸಿ', hi: 'थक गया' },
  hungry: { en: 'Hungry', kn: 'ಹಸಿವು', hi: 'भूखा' },
  thirsty: { en: 'Thirsty', kn: 'ಬಾಯಾರಿಕೆ', hi: 'प्यासा' },

  // Time and Location
  time: { en: 'Time', kn: 'ಸಮಯ', hi: 'समय' },
  today: { en: 'Today', kn: 'ಇಂದು', hi: 'आज' },
  tomorrow: { en: 'Tomorrow', kn: 'ನಾಳೆ', hi: 'कल' },
  yesterday: { en: 'Yesterday', kn: 'ನಿನ್ನೆ', hi: 'कल' },
  home: { en: 'Home', kn: 'ಮನೆ', hi: 'घर' },
  school: { en: 'School', kn: 'ಶಾಲೆ', hi: 'स्कूल' },
  work: { en: 'Work', kn: 'ಕೆಲಸ', hi: 'काम' },
  money: { en: 'Money', kn: 'ಹಣ', hi: 'पैसे' },

  // Emotions and States
  angry: { en: 'Angry', kn: 'ಕೋಪ', hi: 'गुस्सा' },
  excited: { en: 'Excited', kn: 'ಉತ್ಸಾಹ', hi: 'उत्तेजित' },
  scared: { en: 'Scared', kn: 'ಭಯ', hi: 'डरा हुआ' },
  confused: { en: 'Confused', kn: 'ಗೊಂದಲ', hi: 'उलझन में' },
  sick: { en: 'Sick', kn: 'ಅಸ್ವಸ್ಥ', hi: 'बीमार' },
  better: { en: 'Better', kn: 'ಉತ್ತಮ', hi: 'बेहतर' },

  // Social Interactions
  meet: { en: 'Meet', kn: 'ಭೇಟಿ', hi: 'मिलना' },
  talk: { en: 'Talk', kn: 'ಮಾತನಾಡು', hi: 'बात करना' },
  listen: { en: 'Listen', kn: 'ಕೇಳು', hi: 'सुनना' },
  understand: { en: 'Understand', kn: 'ಅರ್ಥಮಾಡಿಕೊ', hi: 'समझना' },
  learn: { en: 'Learn', kn: 'ಕಲಿ', hi: 'सीखना' },
  teach: { en: 'Teach', kn: 'ಕಲಿಸು', hi: 'सिखाना' },

  // Colors (basic)
  red: { en: 'Red', kn: 'ಕೆಂಪು', hi: 'लाल' },
  blue: { en: 'Blue', kn: 'ನೀಲಿ', hi: 'नीला' },
  green: { en: 'Green', kn: 'ಹಸಿರು', hi: 'हरा' },
  yellow: { en: 'Yellow', kn: 'ಹಳದಿ', hi: 'पीला' },
  black: { en: 'Black', kn: 'ಕಪ್ಪು', hi: 'काला' },
  white: { en: 'White', kn: 'ಬಿಳಿ', hi: 'सफेद' },

  // Weather
  hot: { en: 'Hot', kn: 'ಬಿಸಿ', hi: 'गर्म' },
  cold: { en: 'Cold', kn: 'ತಣ್ಣನೆ', hi: 'ठंडा' },
  rain: { en: 'Rain', kn: 'ಮಳೆ', hi: 'बारिश' },
  snow: { en: 'Snow', kn: 'ಹಿಮ', hi: 'बर्फ' },
  sunny: { en: 'Sunny', kn: 'ಬಿಸಿಲು', hi: 'धूप' },
  cloudy: { en: 'Cloudy', kn: 'ವಲಯ', hi: 'बादल' },
};

export const getTranslation = (text: string, language: 'en' | 'kn' | 'hi'): string => {
  const key = text.toLowerCase().trim();

  // Check if we have a direct translation
  if (translations[key]) {
    return translations[key][language] || translations[key].en;
  }

  // Return original text if no translation found
  return text;
};

export const getMultiLanguageOutput = (text: string, languages: string[]): { language: string; text: string; code: string }[] => {
  const output: { language: string; text: string; code: string }[] = [];

  languages.forEach(lang => {
    if (lang === 'en') {
      output.push({
        language: 'English',
        text: getTranslation(text, 'en'),
        code: 'en',
      });
    } else if (lang === 'kn') {
      output.push({
        language: 'ಕನ್ನಡ (Kannada)',
        text: getTranslation(text, 'kn'),
        code: 'kn',
      });
    }
  });

  return output;
};

// New function to get available languages
export const getAvailableLanguages = (): { code: string; name: string; nativeName: string }[] => {
  return [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  ];
};

// Function to check if a sign has translation in a specific language
export const hasTranslation = (text: string, language: 'en' | 'kn'): boolean => {
  const key = text.toLowerCase().trim();
  return translations[key] && translations[key][language] !== undefined;
};
