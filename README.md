# KCB Buni API Web Application

A modern Vue.js web application that integrates with the KCB Buni API for M-Pesa STK Push payments and other financial services.

## Features

- **M-Pesa STK Push Integration**: Send mpesa payment prompt to any M-Pesa number
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Built with Tailwindcss for a beautiful user experience

## Technology Stack

- **Frontend**: Vue 3 (Composition API)
- **Language**: JavaScript (ES6+) Node.js (v18+)
- **UI Framework**: Tailwindcss
- **HTTP Client**: Axios
- **Build Tool**: Vue CLI

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- KCB Buni API credentials (Consumer Key and Consumer Secret)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd kcb-buni-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env
```

4. Update the `.env` file with your KCB Buni API credentials:
```env
VUE_APP_API_BASE_URL=https://uat.buni.kcbgroup.com
VUE_APP_CONSUMER_KEY=your_consumer_key_here
VUE_APP_CONSUMER_SECRET=your_consumer_secret_here
VUE_APP_CALLBACK_URL=http://localhost:8080/callback
```

## Getting KCB Buni API Credentials

1. Visit [KCB Buni Platform](https://buni.kcbgroup.com)
2. Register for an account
3. Navigate to the API section
4. Generate your Consumer Key and Consumer Secret
5. Use the sandbox environment for testing

## Development

1. Start the development server:
```bash
npm run serve
```

2. Open your browser and navigate to `http://localhost:8080`

## Building for Production

1. Build the application:
```bash
npm run build
```

2. The built files will be in the `dist` directory



## API Integration

The application integrates with the following KCB Buni API endpoints:

- **Authentication**: OAuth 2.0 client credentials flow
- **STK Push**: Initiate M-Pesa payments

## Usage

### Send STK Push

1. Navigate to the "Send STK Push" page
2. Enter the recipient's phone number (format: 254712345678)
3. Enter the amount to send
4. Add an optional description
5. Click "Send STK Push"
6. You will receive an M-Pesa STK Push notification
7. Enter your M-Pesa PIN to complete the payment


## Security

- API credentials are stored in environment variables
- Access tokens are stored securely in localStorage
- All API requests use HTTPS
- Input validation is implemented on all forms

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request


## Support

For support with the KCB Buni API, visit the [official documentation](https://buni.kcbgroup.com) or contact KCB support.

## Changelog

### v1.0.0
- Initial release
- M-Pesa STK Push integration
- Responsive design
