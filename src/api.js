const API_URL = 'https://registry.scalar.com/@mail-ufgwz/apis/gallery-api@1.0';

export async function fetchPaintings() {
  try {
    const response = await fetch(API_URL, {
      headers: { 'Accept': 'application/json' }
    });
    const spec = await response.json();
    
    console.log('API Response:', spec);
    
    const paintings = spec.paths?.['/paintings']?.get?.responses?.['200']?.content?.['application/json']?.example;
    
    if (!paintings) {
      console.error('Could not find paintings in API response');
      return [];
    }
    
    console.log('Paintings data:', paintings);
    return paintings;
  } catch (error) {
    console.error('Error fetching paintings:', error);
    return [];
  }
}