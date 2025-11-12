import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/src/lib/db/models';
import { registerSchema } from '@/src/lib/validations/userSchema';
import { handleError } from '@/src/lib/utils/errorHandler';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = registerSchema.parse(body);

    // Check if user already exists
    const existingUser = await User.findOne({
      where: {
        email: validatedData.email,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          error: 'User with this email already exists',
        },
        { status: 400 }
      );
    }

    // Check if username already exists
    const existingUsername = await User.findOne({
      where: {
        username: validatedData.username,
      },
    });

    if (existingUsername) {
      return NextResponse.json(
        {
          success: false,
          error: 'Username is already taken',
        },
        { status: 400 }
      );
    }

    // Generate email verification token
    const emailVerificationToken = crypto.randomBytes(32).toString('hex');

    // Create user
    const user = await User.create({
      username: validatedData.username,
      email: validatedData.email,
      password: validatedData.password, // Will be hashed by the model hook
      fullName: validatedData.fullName,
      emailVerificationToken,
    });

    // TODO: Send verification email (implement email service)
    // await sendVerificationEmail(user.email, emailVerificationToken);

    return NextResponse.json(
      {
        success: true,
        message: 'Registration successful. Please check your email to verify your account.',
        data: {
          id: user.id,
          username: user.username,
          email: user.email,
          fullName: user.fullName,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handleError(error);
  }
}
