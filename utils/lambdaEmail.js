import axios from 'axios';

export async function sendConfirmationEmail(email, subject, message) {
  try {
    const response = await axios.post(
      'https://un4bhzxgh0.execute-api.eu-north-1.amazonaws.com/default/SendConfirmationEmail',
      {
        email,
        subject,
        message
      },
      {
        headers: { 'Content-Type': 'application/json' }
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error sending confirmation email via Lambda:', error?.response?.data || error.message);
    throw error;
  }
}
