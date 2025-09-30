import axios from 'axios'

// Backend base URL (set via environment)
const BACKEND_URL = process.env.VUE_APP_BACKEND_URL || 'http://localhost:4000'

class PaymentService {
  // Initiate an STK Push via backend
  async initiateSTKPush(paymentData) {
    try {
      const response = await axios.post(`${BACKEND_URL}/mpesa/stkpush`, paymentData)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to initiate payment')
    }
  }

  // Retrieve current payment status from backend
  async checkPaymentStatus(checkoutRequestId) {
    try {
      const response = await axios.post(`${BACKEND_URL}/mpesa/status`, { checkoutRequestId })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to check payment status')
    }
  }
}

export default new PaymentService()
