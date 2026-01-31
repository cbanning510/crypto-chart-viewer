import { useAlertStore } from '../store/useAlertStore';
import { useCryptoStore } from '../store/useCryptoStore';
import { sendPriceAlertNotification } from './notificationService';
import { Alert } from '../types';

let alertCheckInterval: NodeJS.Timeout | null = null;

export const startAlertMonitoring = () => {
  if (alertCheckInterval) {
    return; // Already running
  }

  console.log('Starting alert monitoring...');
  
  // Check immediately
  checkAlerts();
  
  // Then check every 30 seconds
  alertCheckInterval = setInterval(() => {
    checkAlerts();
  }, 30000);
};

export const stopAlertMonitoring = () => {
  if (alertCheckInterval) {
    clearInterval(alertCheckInterval);
    alertCheckInterval = null;
    console.log('Stopped alert monitoring');
  }
};

const checkAlerts = async () => {
  const { alerts, triggerAlert } = useAlertStore.getState();
  const { prices } = useCryptoStore.getState();

  if (alerts.length === 0) {
    return;
  }

  console.log(`Checking ${alerts.length} active alerts...`);

  for (const alert of alerts) {
    if (alert.isTriggered) continue;

    const crypto = prices[alert.cryptoId];
    if (!crypto) continue;

    const currentPrice = crypto.current_price;
    const shouldTrigger = evaluateAlertCondition(alert, currentPrice);

    if (shouldTrigger) {
      console.log(`Alert triggered for ${alert.cryptoSymbol}: ${alert.condition} ${alert.targetPrice}`);
      
      // Trigger the alert in the store
      await triggerAlert(alert.id, currentPrice);
      
      // Send push notification
      await sendPriceAlertNotification({
        ...alert,
        currentPrice,
      });
    }
  }
};

const evaluateAlertCondition = (alert: Alert, currentPrice: number): boolean => {
  if (alert.condition === 'above') {
    return currentPrice >= alert.targetPrice;
  } else {
    return currentPrice <= alert.targetPrice;
  }
};

// Debounce helper to prevent rapid successive triggers
const triggeredAlertIds = new Set<string>();

const shouldDebounce = (alertId: string): boolean => {
  if (triggeredAlertIds.has(alertId)) {
    return true;
  }
  
  triggeredAlertIds.add(alertId);
  
  // Clear after 5 minutes
  setTimeout(() => {
    triggeredAlertIds.delete(alertId);
  }, 300000);
  
  return false;
};
