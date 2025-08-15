interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

// Your Google Apps Script web app URL
const FORM_HANDLER_URL = "https://script.google.com/macros/s/AKfycbwfXij7GPGzymjCo-IhBeFGQsem91sQB0FPQq96rQ5ujx4De7cc0syI-eammSTlCpGi/exec";

export const submitFormToGoogleSheets = async (formData: FormData, retries = 3) => {
  try {
    console.log('Sending request to:', FORM_HANDLER_URL);
    console.log('With data:', formData);
    
    // Create a URL with parameters
    const url = new URL(FORM_HANDLER_URL);
    
    const response = await fetch(url.toString(), {
      method: 'POST',
      mode: 'no-cors', // This is important for Google Apps Script
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });

    // When using no-cors, we can't read the response
    // but if we get here without an error, it likely worked
    return {
      success: true,
      message: "Form submitted successfully"
    };

    // Log the raw response text for debugging
    const responseText = await response.text();
    console.log('Raw response:', responseText);

    let data;
    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      throw new Error('Invalid response from server');
    }
    
    if (!data.success) {
      throw new Error(data.message || "Failed to submit form");
    }

    return {
      success: true,
      message: "Form submitted successfully"
    };
  } catch (error) {
    if (retries > 0 && error instanceof TypeError && error.message === 'Failed to fetch') {
      console.warn(`Failed to fetch, retrying... (${retries} attempts left)`);
      // Wait for 1 second before retrying
      await new Promise(resolve => setTimeout(resolve, 1000));
      return submitFormToGoogleSheets(formData, retries - 1);
    }
    
    console.error("Form submission error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to submit form"
    };
  }
};
