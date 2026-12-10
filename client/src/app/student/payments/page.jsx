'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, BadgeCheck, Check, CreditCard, LoaderCircle, LockKeyhole, Smartphone, WalletCards } from 'lucide-react'
import api from '@/services/api'
import { ROUTES } from '@/lib/constants'
import styles from './payments.module.css'

const PLAN_DETAILS = {
  biweekly: {
    name: '2 Weeks',
    description: 'Two weeks of premium learning support.',
    usd: '$6.15',
    kes: 'KES 800',
    cadence: 'every 2 weeks',
    features: ['All premium learning tools', 'Priority AI Twin access', 'Cancel any time'],
  },
  monthly: {
    name: 'Monthly',
    description: 'Full premium access, billed monthly.',
    usd: '$11.54',
    kes: 'KES 1,500',
    cadence: 'per month',
    features: ['All premium learning tools', 'Priority AI Twin access', 'Cancel any time'],
  },
  yearly: {
    name: 'Yearly',
    description: 'A full year of premium learning support.',
    usd: '$134.62',
    kes: 'KES 17,500',
    cadence: 'per year',
    features: ['All premium learning tools', 'Priority AI Twin access', 'Cancel any time'],
  },
}

const PAYMENT_DETAILS = {
  stripe: {
    name: 'Card',
    description: 'Secure card checkout, including Visa.',
    icon: CreditCard,
    currency: 'USD',
  },
  paypal: {
    name: 'PayPal',
    description: 'Pay through your PayPal account.',
    icon: WalletCards,
    currency: 'USD',
  },
  mpesa: {
    name: 'M-Pesa',
    description: 'Approve a secure payment prompt on your phone.',
    icon: Smartphone,
    currency: 'KES',
  },
}

export default function PaymentsPage() {
  const router = useRouter()
  const [catalog, setCatalog] = useState(null)
  const [history, setHistory] = useState([])
  const [premiumActive, setPremiumActive] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('monthly')
  const [selectedProvider, setSelectedProvider] = useState('stripe')
  const [phone, setPhone] = useState('')
  const [paymentId, setPaymentId] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [statusType, setStatusType] = useState('info')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [paymentPending, setPaymentPending] = useState(false)
  const [cancellingPaymentId, setCancellingPaymentId] = useState('')

  const fetchPaymentData = useCallback(async () => {
    const [catalogResponse, historyResponse] = await Promise.all([
      api.get('/payments/catalog'),
      api.get('/payments/history'),
    ])
    if (catalogResponse.error || !catalogResponse.data) {
      throw new Error(catalogResponse.message || 'Payment options could not be loaded.')
    }
    if (historyResponse.error || !historyResponse.data) {
      throw new Error(historyResponse.message || 'Your payment history could not be loaded.')
    }
    return {
      catalog: catalogResponse.data,
      history: historyResponse.data,
    }
  }, [])

  const applyPaymentData = useCallback(({ catalog: nextCatalog, history: nextHistory }) => {
    setCatalog(nextCatalog)
    setHistory(nextHistory.payments || [])
    setPremiumActive(Boolean(nextHistory.premiumActive))
    const methods = nextCatalog.providers || {}
    const firstAvailable = Object.keys(PAYMENT_DETAILS).find(provider => methods[provider]?.available)
    if (firstAvailable) {
      setSelectedProvider(current => (
        methods[current]?.available ? current : firstAvailable
      ))
    }
  }, [])

  const loadPaymentData = useCallback(async () => {
    try {
      applyPaymentData(await fetchPaymentData())
    } catch (error) {
      setStatusType('error')
      setStatusMessage(error.message || 'Payment options could not be loaded.')
    } finally {
      setLoading(false)
    }
  }, [applyPaymentData, fetchPaymentData])

  const refreshPaymentStatus = useCallback(async (id) => {
    const response = await api.get(`/payments/${encodeURIComponent(id)}`)
    if (response.error || !response.data?.payment) {
      throw new Error(response.message || 'Could not verify payment status.')
    }
    return response.data.payment
  }, [])

  useEffect(() => {
    let active = true
    const loadInitialData = async () => {
      try {
        const data = await fetchPaymentData()
        if (active) applyPaymentData(data)
      } catch (error) {
        if (active) {
          setStatusType('error')
          setStatusMessage(error.message || 'Payment options could not be loaded.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }
    loadInitialData()
    return () => {
      active = false
    }
  }, [applyPaymentData, fetchPaymentData])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const returnedPaymentId = params.get('payment_id')
    const checkoutResult = params.get('checkout')
    if (!returnedPaymentId || !checkoutResult) return

    let active = true
    const verifyReturn = async () => {
      setPaymentId(returnedPaymentId)
      if (checkoutResult === 'cancelled') {
        setStatusType('info')
        setStatusMessage('Checkout was cancelled. No payment was taken.')
        return
      }
      if (checkoutResult === 'paypal') {
        try {
          const response = await api.post(
            `/payments/${encodeURIComponent(returnedPaymentId)}/paypal/capture`,
            {}
          )
          if (response.error) throw new Error(response.message || 'PayPal payment has not been confirmed.')
          if (!active) return
          setStatusType('success')
          setStatusMessage('PayPal payment confirmed. Premium access is active.')
          setPaymentPending(false)
          await loadPaymentData()
          return
        } catch (error) {
          if (!active) return
          setStatusType('info')
          setStatusMessage(error.message || 'Waiting for PayPal to confirm your payment.')
          setPaymentPending(true)
          return
        }
      }

      setStatusType('info')
      setStatusMessage('Verifying your payment securely…')
      setPaymentPending(true)
      for (let attempt = 0; active && attempt < 8; attempt += 1) {
        try {
          const payment = await refreshPaymentStatus(returnedPaymentId)
          if (payment.status === 'paid' || payment.status === 'active') {
            setStatusType('success')
            setStatusMessage('Payment confirmed. Premium access is active.')
            setPaymentPending(false)
            await loadPaymentData()
            return
          }
          if (payment.status === 'failed' || payment.status === 'cancelled') {
            setStatusType('error')
            setStatusMessage('The payment was not completed. You can try another method.')
            setPaymentPending(false)
            await loadPaymentData()
            return
          }
        } catch (error) {
          setStatusMessage(error.message || 'Still waiting for the payment provider.')
        }
        await new Promise(resolve => window.setTimeout(resolve, 2500))
      }
      if (active) {
        setStatusMessage('Your payment is still processing. This page will update when it is confirmed.')
      }
    }
    verifyReturn()
    return () => {
      active = false
    }
  }, [loadPaymentData, refreshPaymentStatus])

  useEffect(() => {
    if (!paymentPending || !paymentId) return undefined
    let active = true
    const pollStatus = async () => {
      try {
        const payment = await refreshPaymentStatus(paymentId)
        if (!active) return
        if (payment.status === 'paid' || payment.status === 'active') {
          setStatusType('success')
          setStatusMessage('Payment confirmed. Premium access is active.')
          setPaymentPending(false)
          await loadPaymentData()
        } else if (payment.status === 'failed' || payment.status === 'cancelled') {
          setStatusType('error')
          setStatusMessage('The payment was not completed. You can try another method.')
          setPaymentPending(false)
          await loadPaymentData()
        }
      } catch (error) {
        if (active) console.error('Could not refresh payment status:', error)
      }
    }
    const timer = window.setInterval(pollStatus, 4000)
    pollStatus()
    return () => {
      active = false
      window.clearInterval(timer)
    }
  }, [paymentPending, paymentId, refreshPaymentStatus, loadPaymentData])

  const providerState = catalog?.providers?.[selectedProvider]
  const selectedPlanDetails = PLAN_DETAILS[selectedPlan]
  const selectedPrice = useMemo(() => (
    selectedProvider === 'mpesa'
      ? selectedPlanDetails?.kes
      : selectedPlanDetails?.usd
  ), [selectedProvider, selectedPlanDetails])

  const paypalSubscriptionReady = catalog?.paypalSubscriptionPlansConfigured?.[selectedPlan]
  const selectedPlanAvailable = selectedProvider !== 'paypal'
    || paypalSubscriptionReady

  const startCheckout = async () => {
    if (!providerState?.available || !selectedPlanAvailable) return
    setSubmitting(true)
    setStatusMessage('')
    try {
      const response = await api.post('/payments/checkout', {
        provider: selectedProvider,
        plan: selectedPlan,
        ...(selectedProvider === 'mpesa' ? { phone } : {}),
      })
      if (response.error || !response.data) {
        throw new Error(response.message || 'Could not start checkout.')
      }
      const transaction = response.data.payment
      setPaymentId(transaction.id)
      setStatusType('info')
      if (response.data.checkoutUrl) {
        window.location.assign(response.data.checkoutUrl)
        return
      }
      setStatusMessage(response.data.message || 'Approve the payment prompt on your phone.')
      setPaymentPending(true)
    } catch (error) {
      setStatusType('error')
      setStatusMessage(error.message || 'Could not start checkout. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const cancelSubscription = async (id) => {
    setCancellingPaymentId(id)
    try {
      const response = await api.post(`/payments/${encodeURIComponent(id)}/cancel`, {})
      if (response.error) throw new Error(response.message || 'Could not cancel subscription.')
      setStatusType('success')
      setStatusMessage('Subscription cancelled. Your current paid access remains available until its expiry date.')
      await loadPaymentData()
    } catch (error) {
      setStatusType('error')
      setStatusMessage(error.message || 'Could not cancel subscription.')
    } finally {
      setCancellingPaymentId('')
    }
  }

  const availableProviders = Object.entries(PAYMENT_DETAILS).filter(([id]) => catalog?.providers?.[id]?.available)

  return (
    <main className={styles.page}>
      <div className={styles.pageTopline}>
        <button type="button" className={styles.backButton} onClick={() => router.push(ROUTES.DASHBOARD)}>
          <ArrowLeft size={15} /> Dashboard
        </button>
        <span className={styles.secureNote}><LockKeyhole size={13} /> Secure checkout</span>
      </div>

      <header className={styles.hero}>
        <span className={styles.eyebrow}>MINDBRIDGE PREMIUM</span>
        <h1>Make room for your next breakthrough.</h1>
        {/* From Uiverse.io by JkHuger - https://uiverse.io/JkHuger/spotty-swan-68
            MIT License, Copyright (c) JkHuger (JkHuger) */}
        <div className={styles.bankCard} role="img" aria-label="Decorative MindBridge payment card preview">
          <div className={styles.bankCardInfo}>
            <div className={styles.bankCardLogo}>MindBridge</div>
            <div className={styles.bankCardChip} aria-hidden="true">
              <svg className={styles.bankCardChipLines} viewBox="0 0 100 100">
                <g opacity="0.8">
                  <polyline points="0,50 35,50" fill="none" stroke="#000" strokeWidth="2" />
                  <polyline points="0,20 20,20 35,35" fill="none" stroke="#000" strokeWidth="2" />
                  <polyline points="50,0 50,35" fill="none" stroke="#000" strokeWidth="2" />
                  <polyline points="65,35 80,20 100,20" fill="none" stroke="#000" strokeWidth="2" />
                  <polyline points="100,50 65,50" fill="none" stroke="#000" strokeWidth="2" />
                  <polyline points="35,35 65,35 65,65 35,65 35,35" fill="none" stroke="#000" strokeWidth="2" />
                  <polyline points="0,80 20,80 35,65" fill="none" stroke="#000" strokeWidth="2" />
                  <polyline points="50,100 50,65" fill="none" stroke="#000" strokeWidth="2" />
                  <polyline points="65,65 80,80 100,80" fill="none" stroke="#000" strokeWidth="2" />
                </g>
              </svg>
              <span className={styles.bankCardChipTexture} />
            </div>
            <div className={styles.bankCardType}>premium</div>
            <div className={styles.bankCardNumber} aria-label="Card number hidden">
              <span>••••</span><span>••••</span><span>••••</span><span>••••</span>
            </div>
            <div className={styles.bankCardValid}>Secure<br />checkout</div>
            <div className={styles.bankCardExpiry}>••/••</div>
            <div className={styles.bankCardName}>MindBridge learner</div>
            <div className={styles.bankCardNetwork} aria-hidden="true" />
            <div className={styles.bankCardTexture} />
          </div>
        </div>
        <p>Choose the support that fits your study rhythm. Your learning progress stays yours.</p>
        {catalog?.mode === 'test' && <span className={styles.testBadge}>Test checkout · no real charges</span>}
      </header>

      {statusMessage && (
        <div className={`${styles.statusBanner} ${styles[`status_${statusType}`]}`} role="status">
          {paymentPending && <LoaderCircle size={16} className={styles.spinner} />}
          {!paymentPending && statusType === 'success' && <BadgeCheck size={17} />}
          <span>{statusMessage}</span>
        </div>
      )}

      {premiumActive && (
        <div className={styles.activeBanner}>
          <BadgeCheck size={18} />
          <span>Your account currently has active premium access.</span>
        </div>
      )}

      <div className={styles.checkoutGrid}>
        <section className={styles.planSection} aria-labelledby="plans-heading">
          <div className={styles.sectionHeading}>
            <span className={styles.step}>01</span>
            <div>
              <h2 id="plans-heading">Choose your plan</h2>
              <p>Simple pricing. Cancel recurring plans any time.</p>
            </div>
          </div>
          {loading ? (
            <div className={styles.loadingState}><LoaderCircle size={18} className={styles.spinner} /> Loading plans…</div>
          ) : (
            <div className={styles.planList}>
              {Object.entries(PLAN_DETAILS).map(([id, plan]) => (
                <button
                  type="button"
                  key={id}
                  className={`${styles.planCard} ${selectedPlan === id ? styles.planSelected : ''}`}
                  aria-pressed={selectedPlan === id}
                  onClick={() => setSelectedPlan(id)}
                >
                  <span className={styles.planRadio}>{selectedPlan === id && <span />}</span>
                  <span className={styles.planMain}>
                    <span className={styles.planTitleRow}>
                      <strong>{plan.name}</strong>
                      {id === 'yearly' && <span className={styles.valueBadge}>BEST VALUE</span>}
                    </span>
                    <span className={styles.planDescription}>{plan.description}</span>
                  </span>
                  <span className={styles.planPrice}>
                    <strong>{selectedProvider === 'mpesa' ? plan.kes : plan.usd}</strong>
                    <span>
                      {selectedProvider === 'mpesa' ? `${plan.usd} · ${plan.cadence}` : `${plan.kes} · ${plan.cadence}`}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        <aside className={styles.checkoutAside}>
          <section className={styles.paymentSection} aria-labelledby="payment-heading">
            <div className={styles.sectionHeading}>
              <span className={styles.step}>02</span>
              <div>
                <h2 id="payment-heading">Payment method</h2>
                <p>Choose a secure way to pay.</p>
              </div>
            </div>
            <div className={styles.methodList}>
              {Object.entries(PAYMENT_DETAILS).map(([id, method]) => {
                const Icon = method.icon
                const available = catalog?.providers?.[id]?.available
                return (
                  <button
                    type="button"
                    key={id}
                    className={`${styles.methodCard} ${selectedProvider === id ? styles.methodSelected : ''} ${!available ? styles.methodDisabled : ''}`}
                    aria-pressed={selectedProvider === id}
                    disabled={!available}
                    onClick={() => setSelectedProvider(id)}
                    title={available ? method.description : `${method.name} checkout needs provider credentials to be configured.`}
                  >
                    <span className={styles.methodIcon}><Icon size={17} /></span>
                    <span className={styles.methodText}>
                      <strong>{method.name}</strong>
                      <span>{id === 'stripe' ? 'Visa and major cards' : method.description}</span>
                    </span>
                    {available
                      ? selectedProvider === id && <Check size={16} className={styles.methodCheck} />
                      : <span className={styles.setupLabel}>Setup needed</span>}
                  </button>
                )
              })}
            </div>
            {availableProviders.length === 0 && !loading && (
              <p className={styles.configurationMessage}>Payment providers are not configured yet. Ask your administrator to add the test credentials.</p>
            )}
            {selectedProvider === 'mpesa' && (
              <label className={styles.phoneField}>
                M-Pesa phone number
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="0712 345 678"
                  value={phone}
                  onChange={event => setPhone(event.target.value)}
                  required
                />
                <span>Use the Kenyan number that should receive the payment prompt.</span>
              </label>
            )}
            {selectedProvider === 'mpesa' && (
              <p className={styles.manualRenewalNote}>
                M-Pesa payments are one-time. Renew your {selectedPlanDetails?.name} plan manually when it expires.
              </p>
            )}
            {selectedProvider === 'paypal' && !selectedPlanAvailable && (
              <p className={styles.configurationMessage}>
                PayPal recurring checkout needs the matching PayPal subscription plan ID configured.
              </p>
            )}
          </section>

          <section className={styles.summaryCard} aria-label="Order summary">
            <h2>Order summary</h2>
            <div className={styles.summaryLine}>
              <span>MindBridge Premium · {selectedPlanDetails?.name}</span>
              <strong>{selectedPrice}</strong>
            </div>
            <div className={styles.summaryLineMuted}>
              <span>{selectedPlanDetails?.cadence}</span>
              <span>{selectedProvider === 'mpesa' ? 'KES' : 'USD'}</span>
            </div>
            <div className={styles.summaryDivider} />
            <div className={styles.totalLine}>
              <span>Total today</span>
              <strong>{selectedPrice}</strong>
            </div>
            <button
              type="button"
              className={styles.checkoutButton}
              disabled={
                loading
                || submitting
                || !providerState?.available
                || !selectedPlanAvailable
                || (selectedProvider === 'mpesa' && !phone.trim())
              }
              onClick={startCheckout}
            >
              {submitting
                ? <><LoaderCircle size={16} className={styles.spinner} /> Starting secure checkout…</>
                : <>Continue to payment <ArrowRight size={16} /></>}
            </button>
            <p className={styles.termsNote}>
              {selectedProvider === 'mpesa'
                ? 'M-Pesa access renews manually. No automatic charge will be made.'
                : 'Recurring plan. You can cancel before the next billing date.'}
            </p>
            <div className={styles.trustLine}><LockKeyhole size={12} /> Payment details are handled by your selected provider.</div>
          </section>
        </aside>
      </div>

      <section className={styles.features} aria-label="Premium membership benefits">
        <h2>Made for steady progress</h2>
        <div className={styles.featureGrid}>
          {['Personalized AI study support', 'Focused revision tools', 'Learning insights that keep you on track'].map(feature => (
            <div key={feature}><Check size={15} /> {feature}</div>
          ))}
        </div>
      </section>

      {history.length > 0 && (
        <section className={styles.historySection}>
          <h2>Recent payments</h2>
          <div className={styles.historyList}>
            {history.slice(0, 5).map(payment => (
              <div className={styles.historyRow} key={payment.id}>
                <div>
                  <strong>MindBridge Premium · {PLAN_DETAILS[payment.plan]?.name || payment.plan}</strong>
                  <span>{payment.provider} · {new Date(payment.createdAt).toLocaleDateString()}</span>
                </div>
                <div className={styles.historyAmount}>
                  <strong>{(payment.amountMinor / 100).toFixed(2)} {payment.currency}</strong>
                  <span className={styles[`paymentStatus_${payment.status}`]}>{payment.status}</span>
                  {payment.billingType === 'recurring' && payment.status === 'active' && payment.provider !== 'mpesa' && (
                    <button
                      type="button"
                      className={styles.cancelButton}
                      disabled={cancellingPaymentId === payment.id}
                      onClick={() => cancelSubscription(payment.id)}
                    >
                      {cancellingPaymentId === payment.id ? 'Cancelling…' : 'Cancel subscription'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
