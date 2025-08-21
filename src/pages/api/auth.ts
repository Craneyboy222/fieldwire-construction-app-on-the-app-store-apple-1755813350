import { NextApiRequest, NextApiResponse } from 'next';
import { validateLoginInput, validateRegisterInput } from '../../utils/validators';
import { loginUser, registerUser } from '../../services/authService';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  try {
    switch (method) {
      case 'POST':
        const { email, password } = req.body;
        if (req.url.endsWith('/login')) {
          const validationErrors = validateLoginInput(email, password);
          if (validationErrors) return res.status(400).json({ errors: validationErrors });
          const userData = await loginUser(email, password);
          return res.status(200).json(userData);
        } else if (req.url.endsWith('/register')) {
          const { name, email, password } = req.body;
          const validationErrors = validateRegisterInput(name, email, password);
          if (validationErrors) return res.status(400).json({ errors: validationErrors });
          const newUser = await registerUser(name, email, password);
          return res.status(201).json(newUser);
        }
        break;
      default:
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}