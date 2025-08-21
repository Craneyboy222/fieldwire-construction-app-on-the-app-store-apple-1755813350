import stripe from 'stripe';

const stripeClient = stripe(process.env.STRIPE_SECRET_KEY);

export const createCustomer = async (email) => {
  return await stripeClient.customers.create({
    email
  });
};

export const createCharge = async (customerId, amount, currency = 'usd') => {
  return await stripeClient.charges.create({
    amount,
    currency,
    customer: customerId
  });
};