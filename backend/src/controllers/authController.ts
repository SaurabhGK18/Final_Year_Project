import { Request, Response } from 'express';
import { hashPassword, comparePassword, generateToken } from '../utils/auth';
import { LoginRequest, RegisterRequest, LoginResponse, UserRole } from '../types';
import { prisma } from '../prisma';

export const userLogin = async (req: Request, res: Response) => {
  try {
    const { email, password }: LoginRequest = req.body;
    
    console.log('🔍 LOGIN ATTEMPT - User Login');
    console.log('📧 Email:', email);
    console.log('🔑 Password length:', password?.length);

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        doctorProfile: true
      }
    });

    console.log('👤 User found:', !!user);
    if (user) {
      console.log('🔍 User role:', user.role);
      console.log('🔍 User ID:', user.id);
    }

    if (!user || user.role !== 'PATIENT') {
      console.log('❌ User not found or wrong role');
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await comparePassword(password, user.password);
    console.log('🔐 Password valid:', isValidPassword);
    
    if (!isValidPassword) {
      console.log('❌ Invalid password');
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user.id, user.role as UserRole);

    const response: LoginResponse = {
      token,
      role: user.role as UserRole,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };

    res.json(response);
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const adminLogin = async (req: Request, res: Response) => {
  try {
    const { email, password }: LoginRequest = req.body;
    
    console.log('🔍 LOGIN ATTEMPT - Admin Login');
    console.log('📧 Email:', email);
    console.log('🔑 Password length:', password?.length);

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        doctorProfile: true
      }
    });

    console.log('👤 User found:', !!user);
    if (user) {
      console.log('🔍 User role:', user.role);
      console.log('🔍 User ID:', user.id);
    }

    if (!user || (user.role !== 'ADMIN' && user.role !== 'DOCTOR')) {
      console.log('❌ User not found or wrong role for admin login');
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await comparePassword(password, user.password);
    console.log('🔐 Password valid:', isValidPassword);
    
    if (!isValidPassword) {
      console.log('❌ Invalid password for admin login');
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user.id, user.role as UserRole);

    const response: LoginResponse = {
      token,
      role: user.role as UserRole,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };

    res.json(response);
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const userRegister = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, password }: RegisterRequest = req.body;

    // Input validation
    if (!name || name.trim() === '') {
      return res.status(400).json({ error: 'Name is required' });
    }
    if (!email || email.trim() === '') {
      return res.status(400).json({ error: 'Email is required' });
    }
    if (!password || password.trim() === '') {
      return res.status(400).json({ error: 'Password is required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long' });
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword,
        role: 'PATIENT',
      },
    });

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
