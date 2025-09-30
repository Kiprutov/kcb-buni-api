require('dotenv').config()
const express = require('express')
const axios = require('axios')
const cors = require('cors')

// Basic server setup

const app = express()
app.use(cors())
app.use(express.json())

const {
  PORT,
  KCB_BASE_URL,
  KCB_CONSUMER_KEY,
  KCB_CONSUMER_SECRET,
  KCB_PASSKEY,
  KCB_SHORTCODE,
  KCB_CALLBACK_URL,
} = process.env

function assertEnv(varName) {
  if (!process.env[varName]) {
    console.error(`Missing required environment variable: ${varName}`)
    process.exit(1)
  }
}

// Validate required environment variables at startup
assertEnv('KCB_BASE_URL')
assertEnv('KCB_CONSUMER_KEY')
assertEnv('KCB_CONSUMER_SECRET')
assertEnv('KCB_PASSKEY')
assertEnv('KCB_SHORTCODE')
assertEnv('KCB_CALLBACK_URL')

const getAccessToken = async () => {
  const credentials = Buffer.from(`${KCB_CONSUMER_KEY}:${KCB_CONSUMER_SECRET}`).toString('base64')
  const response = await axios.post(
    `${KCB_BASE_URL}/token?grant_type=client_credentials`,
    {},
    {
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    }
  )
  return response.data.access_token
}

app.post('/mpesa/stkpush', async (req, res) => {
  try {
    const { phoneNumber, amount, accountReference, description } = req.body
    
    const token = await getAccessToken()

    const payload = {
      phoneNumber: phoneNumber,
      amount: amount.toString(),
      invoiceNumber: accountReference || `KCB-${Date.now()}`,
      sharedShortCode: true,
      orgShortCode: KCB_SHORTCODE,
      orgPassKey: KCB_PASSKEY,
      callbackUrl: KCB_CALLBACK_URL,
      transactionDescription: description || 'Payment via KCB Buni App'
    }

    const response = await axios.post(
      `${KCB_BASE_URL}/mm/api/request/1.0.0/stkpush`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    )
    res.json(response.data)
  } catch (error) {
    console.error('STK push error:', error.response?.data || error.message)
    res.status(500).json({ error: 'Failed to initiate payment', details: error.response?.data || error.message })
  }
})

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'KCB Buni Server is running',
    timestamp: new Date().toISOString()
  })
})
// In-memory store for payment status (replace with a database in production)
const paymentStatuses = new Map()

// Callback endpoint to receive payment results from KCB
app.post('/mpesa/callback', (req, res) => {
  try {
    const { Body } = req.body
    if (Body && Body.stkCallback) {
      const { 
        ResultCode, 
        ResultDesc, 
        CheckoutRequestID, 
        MerchantRequestID,
        CallbackMetadata 
      } = Body.stkCallback

      // Store payment status for later retrieval
      const paymentResult = {
        CheckoutRequestID,
        MerchantRequestID,
        ResultCode,
        ResultDesc,
        timestamp: new Date().toISOString(),
        status: ResultCode === 0 ? 'completed' : 'failed'
      }
      
      // Extract payment details if successful
      if (ResultCode === 0 && CallbackMetadata && CallbackMetadata.Item) {
        const items = Array.isArray(CallbackMetadata.Item) ? CallbackMetadata.Item : [CallbackMetadata.Item]
        items.forEach(item => {
          if (item.Name === 'Amount') paymentResult.amount = item.Value
          if (item.Name === 'MpesaReceiptNumber') paymentResult.receiptNumber = item.Value
          if (item.Name === 'PhoneNumber') paymentResult.phoneNumber = item.Value
          if (item.Name === 'TransactionDate') paymentResult.transactionDate = item.Value
        })
      }
      
      // Store the result
      paymentStatuses.set(CheckoutRequestID, paymentResult)
    }
    
    res.json({ message: 'Callback received successfully' })
  } catch (error) {
    console.error('Callback processing error:', error.message)
    res.status(500).json({ error: 'Callback processing failed' })
  }
})

// Check payment status endpoint
app.post('/mpesa/status', (req, res) => {
  const { checkoutRequestId } = req.body
  if (!checkoutRequestId) {
    return res.status(400).json({ error: 'CheckoutRequestID is required' })
  }
  
  // Check if we have the payment result from callback
  const paymentResult = paymentStatuses.get(checkoutRequestId)
  
  if (paymentResult) {
    res.json(paymentResult)
  } else {
    // Payment still pending - return a deterministic pending state and let the frontend continue polling
    res.json({
      ResultCode: null,
      ResultDesc: 'Pending confirmation',
      CheckoutRequestID: checkoutRequestId,
      status: 'pending'
    })
  }
})

app.listen(Number(PORT || 4000), () => {
  console.log(`Backend server running on port ${Number(PORT || 4000)}`)
})
