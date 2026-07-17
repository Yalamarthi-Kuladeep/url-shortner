import { successResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { loginUser, registerUser } from '../services/authService.js';

export const register = asyncHandler(async (req, res) => {
  const data = await registerUser(req.body);
  return successResponse(res, 201, 'Registration successful', data);
});

export const login = asyncHandler(async (req, res) => {
  const data = await loginUser(req.body);
  return successResponse(res, 200, 'Login successful', data);
});

export const me = asyncHandler(async (req, res) => {
  return successResponse(res, 200, 'Profile fetched successfully', { user: req.user });
});
