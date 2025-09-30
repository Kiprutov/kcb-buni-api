<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
    <!-- Main App Header (sticky) -->
    <header class="fixed top-0 inset-x-0 z-30 bg-white/80 backdrop-blur border-b border-gray-200">
      <div class="mx-auto px-4 py-3 flex items-center">
        <div class="w-8 h-8 mr-3 rounded-md bg-blue-600 text-white flex items-center justify-center">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
        <h1 class="text-sm font-semibold tracking-tight text-gray-900">KCB Buni API</h1>
      </div>
    </header>

    
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-20">
      <div class="w-full h-full bg-gradient-to-br from-blue-100/30 to-indigo-100/30"></div>
    </div>

    <!-- Content Area (offset for header) -->
    <div class="relative w-full mx-auto pt-16 p-4 flex items-center justify-center">
      <!-- Modal Overlay -->
      <div v-if="showModal" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"></div>
      <!-- Modal Content -->
      <transition name="modal" appear>
        <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div class="w-full max-w-md bg-white rounded-md shadow-sm ring-1 ring-gray-900/5 overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-100">
              <div class="flex items-start">
                <div :class="[
                  'w-9 h-9 rounded-full flex items-center justify-center mr-3',
                  modalType === 'success'
                    ? 'bg-green-50 text-green-600 ring-1 ring-green-100'
                    : 'bg-red-50 text-red-600 ring-1 ring-red-100',
                ]">
                  <svg v-if="modalType === 'success'" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                  <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                  </svg>
                </div>
                <div class="min-w-0">
                  <div class="text-sm font-semibold text-gray-900 tracking-tight">
                    {{ modalTitle }}
                  </div>
                  <div v-if="modalTitle === 'STK Push Sent'" class="text-xs text-gray-500">
                    Secure, fast and reliable
                  </div>
                </div>
                <button @click="closeModal" class="ml-auto text-gray-400 hover:text-gray-600 focus:outline-none">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div class="px-6 py-6 text-gray-700">
              <div v-if="modalTitle === 'STK Push Sent'" class="text-center space-y-4">
                <div class="relative mx-auto w-16 h-16">
                  <span class="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping"></span>
                  <span class="absolute inset-2 rounded-full bg-emerald-500/30 animate-ping"></span>
                  <div
                    class="relative w-full h-full rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-sm">
                    <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                </div>
                <div class="space-y-1">
                  <div class="text-base font-semibold text-gray-900">
                    Awaiting payment confirmation...
                  </div>
                  <div class="text-sm text-gray-600">
                    Waiting for you to complete payment on your phone...
                  </div>
                </div>
              </div>
              <div v-else class="whitespace-pre-line">{{ modalMessage }}</div>
            </div>
            <div class="px-6 py-4 bg-gray-50/60 border-t border-gray-100 flex justify-end gap-2">
              <button v-if="modalTitle === 'STK Push Sent'" @click="checkPaymentStatus" :disabled="checkingStatus"
                class="px-5 py-2 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed">
                {{ checkingStatus ? "Checking..." : "Check Payment" }}
              </button>
              <button @click="closeModal"
                class="px-5 py-2 rounded-md bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50 focus:outline-none">
                Close
              </button>
            </div>
          </div>
        </div>
      </transition>
      <!-- Main Card -->
      <div class="bg-white rounded-lg shadow-sm ring-1 ring-gray-900/5 overflow-hidden w-full max-w-5xl">
        <!-- Header with KCB Branding -->
        <div class="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
          <div class="flex items-center justify-center mb-2">
            <div class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mr-3 ring-1 ring-white/20">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <div>
              <h1 class="text-lg font-semibold tracking-tight">KCB Buni</h1>
              <p class="text-blue-100 text-xs">Secure Payment Gateway</p>
            </div>
          </div>
        </div>

        <!-- Form + Info (two-column) -->
        <div class="p-6 md:p-8">
          <div class="grid md:grid-cols-2 gap-8 items-start">
            <!-- Left: Form -->
            <div>
              <form @submit.prevent="submitSTKPush" class="space-y-6">
            <!-- Phone Number Field -->
            <div class="space-y-2">
              <label class="block text-sm font-semibold text-gray-700">
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Phone Number
                </div>
              </label>
              <div class="relative">
                <input v-model="phoneNumber" type="text" placeholder="2547XXXXXXXX"
                  class="w-full px-4 py-3 pl-12 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-600 transition-colors"
                  :class="{
                    'border-red-400 bg-red-50': phoneError,
                    'border-gray-300': !phoneError,
                  }" required />
                <div class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
              </div>
              <p v-if="phoneError" class="text-sm text-red-500 flex items-center">
                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
                {{ phoneError }}
              </p>
            </div>

            <!-- Amount Field -->
            <div class="space-y-2">
              <label class="block text-sm font-semibold text-gray-700">
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  Amount (KES)
                </div>
              </label>
              <div class="relative">
                <input v-model="amount" type="number" min="1" max="150000" placeholder="100"
                  class="w-full px-4 py-3 pl-12 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-600 transition-colors"
                  :class="{
                    'border-red-400 bg-red-50': amountError,
                    'border-gray-300': !amountError,
                  }" required />
                <div class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <span class="text-sm font-medium">KES</span>
                </div>
              </div>
              <p v-if="amountError" class="text-sm text-red-500 flex items-center">
                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
                {{ amountError }}
              </p>
            </div>

            <!-- Account Reference Field -->
            <div class="space-y-2">
              <label class="block text-sm font-semibold text-gray-700">
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Account Reference
                  <span class="text-gray-400 font-normal ml-1">(optional)</span>
                </div>
              </label>
              <input v-model="accountReference" type="text" placeholder="Enter reference number"
                class="w-full px-4 py-3 pl-12 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-600 transition-colors" />
            </div>

            <!-- Description Field -->
            <div class="space-y-2">
              <label class="block text-sm font-semibold text-gray-700">
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                  Description
                  <span class="text-gray-400 font-normal ml-1">(optional)</span>
                </div>
              </label>
              <textarea v-model="description" placeholder="Enter payment description" rows="3"
                class="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-600 transition-colors resize-none"></textarea>
            </div>

                <!-- Submit Button -->
                <button type="submit"
                  class="w-full py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  :disabled="loading || waitingForPin">
                  <div class="flex items-center justify-center">
                    <span v-if="loading"
                      class="animate-spin mr-2 inline-block border-2 border-white border-t-transparent rounded-full w-4 h-4"></span>
                    <svg v-if="!loading" class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    {{ loading ? "Processing..." : "Send STK Push" }}
                  </div>
                </button>
              </form>

              <!-- Payment Reference -->
              <div v-if="paymentId" class="mt-6 p-4 bg-gray-50 rounded-md ring-1 ring-gray-200">
                <div class="text-center">
                  <div class="text-sm font-semibold text-gray-700 mb-2">Payment Reference</div>
                  <div class="bg-white rounded-md p-3 border border-dashed border-gray-300">
                    <div class="text-gray-700 font-mono text-xs break-all">{{ paymentId }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Steps / Information with single centered attribution at bottom -->
            <aside class="hidden md:flex flex-col justify-between min-h-[28rem]">
              <div class="p-4 rounded-md ring-1 ring-gray-200 bg-gray-50">
                <div class="text-sm font-semibold text-gray-800 mb-3">How it works</div>
                <ol class="space-y-3 text-sm text-gray-700">
                  <li class="flex items-start">
                    <span class="mt-0.5 mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white text-xs">1</span>
                    Enter your phone number and amount.
                  </li>
                  <li class="flex items-start">
                    <span class="mt-0.5 mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white text-xs">2</span>
                    Click “Send STK Push”.
                  </li>
                  <li class="flex items-start">
                    <span class="mt-0.5 mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white text-xs">3</span>
                    Approve the prompt on your phone with your M‑Pesa PIN.
                  </li>
                  <li class="flex items-start">
                    <span class="mt-0.5 mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white text-xs">4</span>
                    Use “Check Payment” in the modal to update status.
                  </li>
                </ol>
              </div>
              <div class="flex-1 flex items-center justify-center">
                <div class="text-right text-gray-600 text-xs bg-white/70 backdrop-blur px-3 py-2 rounded-md ring-1 ring-gray-200 shadow-sm">
                  <div>Developed by <a href="https://x.com/VictorKipruto" target="_blank" rel="noopener noreferrer" class="font-semibold text-blue-600 hover:underline">Victor Rotich</a></div>
                  
                  <div class="text-[11px] text-gray-500">Secure • Fast • Reliable</div>
                </div>
              </div>
                <div class="text-center">
                  <a href="https://github.com/VictorKipruto/kcb-buni-api" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center justify-center text-gray-500 hover:text-blue-600 transition-colors">
                    <svg class="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387 0.599 0.111 0.793-0.261 0.793-0.577v-2.234c-3.338 0.724-4.042-1.61-4.042-1.61-0.545-1.386-1.333-1.756-1.333-1.756-1.089-0.745 0.083-0.729 0.083-0.729 1.205 0.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.492 0.998 0.108-0.776 0.418-1.305 0.762-1.604-2.665-0.299-5.467-1.332-5.467-5.931 0-1.311 0.469-2.381 1.236-3.221-0.124-0.3-0.535-1.524 0.117-3.176 0 0 1.008-0.322 3.301 1.23 0.957-0.266 1.983-0.399 3.003-0.399 1.02 0 2.047 0.133 3.004 0.399 2.294-1.552 3.302-1.23 3.302-1.23 0.653 1.653 0.242 2.876 0.118 3.176 0.77 0.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.624-5.479 5.921 0.43 0.372 0.823 1.102 0.823 2.222v3.293c0 0.319 0.192 0.694 0.801 0.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                </div>
            </aside>
          
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import payments from "./services/payments";

const phoneNumber = ref("");
const amount = ref("");
const accountReference = ref("");
const description = ref("");
const loading = ref(false);
const statusMessage = ref("");
const phoneError = ref("");
const amountError = ref("");
const waitingForPin = ref(false);
const paymentId = ref(null);
const checkingStatus = ref(false);

// Modal state
const showModal = ref(false);
const modalMessage = ref("");
const modalType = ref("success");
const modalTitle = ref("");

function openModal(message, type = "success", title = null) {
  modalMessage.value = message;
  modalType.value = type;
  modalTitle.value = title || (type === "success" ? "Success" : "Error");
  showModal.value = true;
}

function closeModal() {
  showModal.value = false;
  waitingForPin.value = false;
  checkingStatus.value = false;
}

function validateForm() {
  phoneError.value = "";
  amountError.value = "";
  let valid = true;
  if (!/^2547\d{8}$/.test(phoneNumber.value)) {
    phoneError.value = "Format: 2547XXXXXXXX";
    valid = false;
  }
  if (
    !amount.value ||
    isNaN(amount.value) ||
    parseFloat(String(amount.value)) <= 0
  ) {
    amountError.value = "Amount must be greater than 0";
    valid = false;
  } else if (parseFloat(String(amount.value)) > 150000) {
    amountError.value = "Amount cannot exceed 150,000";
    valid = false;
  }
  return valid;
}

async function submitSTKPush() {
  if (!validateForm()) return;
  loading.value = true;
  statusMessage.value = "";
  try {
    const paymentData = {
      phoneNumber: phoneNumber.value,
      amount: amount.value,
      accountReference: accountReference.value,
      description: description.value,
    };
    const response = await payments.initiateSTKPush(paymentData);
    console.log("Frontend received response:", response);

    if (
      (response &&
        response.response &&
        response.response.ResponseCode === "0") ||
      (response && response.header && response.header.statusCode === "0")
    ) {
      statusMessage.value = "Awaiting payment confirmation...";
      loading.value = false;
      waitingForPin.value = true;
      paymentId.value =
        response.response?.CheckoutRequestID ||
        response.response?.MerchantRequestID;
      openModal(
        "Awaiting payment confirmation...\nWaiting for you to complete payment on your phone...",
        "success",
        "STK Push Sent"
      );
    } else {
      statusMessage.value =
        response.response?.ResponseDescription ||
        response.header?.statusDescription ||
        "Failed to send STK Push.";
      loading.value = false;
      waitingForPin.value = false;
      openModal(statusMessage.value, "error", "Payment Error");
    }
  } catch (error) {
    statusMessage.value = error.message || "Failed to send STK Push.";
    openModal(statusMessage.value, "error", "Payment Error");
  } finally {
    loading.value = false;
  }
}

function resetForm() {
  phoneNumber.value = "";
  amount.value = "";
  accountReference.value = "";
  description.value = "";
  statusMessage.value = "";
  phoneError.value = "";
  amountError.value = "";
  waitingForPin.value = false;
  paymentId.value = null;
  checkingStatus.value = false;
  showModal.value = false;
  modalMessage.value = "";
  modalType.value = "success";
  modalTitle.value = "";
}
</script>
