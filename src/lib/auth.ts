import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import Admin from '@/lib/models/Admin';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const email = credentials.email.trim().toLowerCase().slice(0, 254);
        if(credentials.password.length>256 || credentials.email.length>254) return null;
        const password = credentials.password;

        const defaultEmail=process.env.ADMIN_EMAIL?.trim().toLowerCase()
        const defaultPassword=process.env.ADMIN_PASSWORD
        if(defaultPassword && defaultEmail && email===defaultEmail && password===defaultPassword) {
          return {
            id: 'admin-1',
            email: email,
            name: 'Levroun Admin',
            role: 'admin',
          };
        }

        try {
          if (!(await connectDB())) return null;
          const admin = await Admin.findOne({ email }).select('+password');
          if (admin) {
            const isValid = await bcrypt.compare(password, admin.password);
            if (isValid) {
              return {
                id: admin._id.toString(),
                email: admin.email,
                name: admin.name,
                role: admin.role,
              };
            }
          }
        } catch {
          console.error('Admin sign-in is unavailable.');
        }

        return null;
      },
    }),
  ],
  session: { strategy: 'jwt', maxAge: 8*60*60 },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string; role?: string }).id = token.id as string;
        (session.user as { id?: string; role?: string }).role = token.role as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/admin/login',
    error: '/admin/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
};
