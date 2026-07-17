import { successResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  createShortUrl,
  deleteUrl,
  getUrlForUser,
  getUserStats,
  getUserUrls,
  resolveShortCode,
  updateUrl
} from '../services/urlService.js';

export const createUrl = asyncHandler(async (req, res) => {
  const url = await createShortUrl({ ...req.body, userId: req.user._id });
  return successResponse(res, 201, 'Short URL created successfully', { url });
});

export const getMyUrls = asyncHandler(async (req, res) => {
  const { urls, pagination } = await getUserUrls({ ...req.query, userId: req.user._id });
  return successResponse(res, 200, 'URLs fetched successfully', { urls }, pagination);
});

export const getUrlAnalytics = asyncHandler(async (req, res) => {
  const url = await getUrlForUser({ id: req.params.id, userId: req.user._id });
  return successResponse(res, 200, 'Analytics fetched successfully', { url });
});

export const updateUrlById = asyncHandler(async (req, res) => {
  const url = await updateUrl({ id: req.params.id, userId: req.user._id, ...req.body });
  return successResponse(res, 200, 'URL updated successfully', { url });
});

export const deleteUrlById = asyncHandler(async (req, res) => {
  await deleteUrl({ id: req.params.id, userId: req.user._id });
  return successResponse(res, 200, 'URL deleted successfully');
});

export const redirectToOriginalUrl = asyncHandler(async (req, res) => {
  const originalUrl = await resolveShortCode(req.params.shortCode);
  return res.redirect(302, originalUrl);
});

export const getStats = asyncHandler(async (req, res) => {
  const stats = await getUserStats(req.user._id);
  return successResponse(res, 200, 'Stats fetched successfully', { stats });
});
