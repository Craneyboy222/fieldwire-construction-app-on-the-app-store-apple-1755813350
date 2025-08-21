import Stripe from 'stripe';

export class PaymentService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });
  }

  async createCharge(amount: number, currency: string, source: string) {
    try {
      const charge = await this.stripe.charges.create({
        amount,
        currency,
        source
      });
      return charge;
    } catch (error) {
      console.error('Error creating charge:', error);
      throw error;
    }
  }
}
