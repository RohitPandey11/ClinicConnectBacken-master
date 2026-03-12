import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

const ses = new SESClient({ region: 'us-east-1' });

export const handler = async (event) => {
  try {
    let body;
    if (event.body) {
      body = typeof event.body === 'string' ? JSON.parse(event.body) : event.body;
    } else {
      body = event;
    }

    const { email, subject, message } = body;

    if (!email || !subject || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false, message: 'Missing email, subject, or message.' }),
      };
    }

    const params = {
      Destination: { ToAddresses: [email] },
      Message: {
        Body: { Text: { Data: message } },
        Subject: { Data: subject }
      },
      Source: process.env.SES_EMAIL_FROM
    };

    await ses.send(new SendEmailCommand(params));

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: 'Email sent.' }),
    };
  } catch (err) {
    console.error('Error sending email:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, message: 'Failed to send email.' }),
    };
  }
};