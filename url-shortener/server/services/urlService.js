import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { Url } from '../models/Url.js';
import { AppError } from '../utils/AppError.js';
import { generateBase62Code } from '../utils/base62.js';
import { isValidHttpUrl } from '../utils/validateUrl.js';

const buildUrlDto = (url) => ({
  id: url._id,
  originalUrl: url.originalUrl,
  shortCode: url.shortCode,
  customAlias: url.customAlias,
  shortUrl: `${env.baseUrl}/${url.shortCode}`,
  clicks: url.clicks,
  createdBy: url.createdBy,
  expiryDate: url.expiryDate,
  createdAt: url.createdAt,
  updatedAt: url.updatedAt,
  isExpired: Boolean(url.expiryDate && url.expiryDate.getTime() <= Date.now())
});

const makeUniqueCode = async () => {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const code = generateBase62Code(attempt < 4 ? 7 : 9);
    const exists = await Url.exists({ shortCode: code });

    if (!exists) return code;
  }

  throw new AppError('Could not generate a unique short code', 503);
};

const normalizeExpiryDate = (expiryDate) => {
  if (!expiryDate) return null;

  const date = new Date(expiryDate);

  if (Number.isNaN(date.getTime())) {
    throw new AppError('Expiry date is invalid', 422);
  }

  if (date.getTime() <= Date.now()) {
    throw new AppError('Expiry date must be in the future', 422);
  }

  return date;
};

export const createShortUrl = async ({ originalUrl, customAlias, expiryDate, userId }) => {
  if (!isValidHttpUrl(originalUrl)) {
    throw new AppError('Only valid http and https URLs are allowed', 422);
  }

  const sanitizedAlias = customAlias?.trim() || null;
  let shortCode = sanitizedAlias;

  if (sanitizedAlias) {
    const exists = await Url.exists({ shortCode: sanitizedAlias });

    if (exists) {
      throw new AppError('Custom alias is already in use', 409);
    }
  } else {
    shortCode = await makeUniqueCode();
  }

  const url = await Url.create({
    originalUrl,
    shortCode,
    customAlias: sanitizedAlias,
    expiryDate: normalizeExpiryDate(expiryDate),
    createdBy: userId
  });

  return buildUrlDto(url);
};

export const getUserUrls = async ({ userId, page = 1, limit = 10, search = '', expired }) => {
  const currentPage = Math.max(Number(page) || 1, 1);
  const perPage = Math.min(Math.max(Number(limit) || 10, 1), 50);
  const query = { createdBy: userId };
  const andFilters = [];

  if (search) {
    andFilters.push({
      $or: [
        { originalUrl: { $regex: search, $options: 'i' } },
        { shortCode: { $regex: search, $options: 'i' } },
        { customAlias: { $regex: search, $options: 'i' } }
      ]
    });
  }

  if (expired === 'true') {
    andFilters.push({ expiryDate: { $ne: null, $lte: new Date() } });
  }

  if (expired === 'false') {
    andFilters.push({ $or: [{ expiryDate: null }, { expiryDate: { $gt: new Date() } }] });
  }

  if (andFilters.length > 0) {
    query.$and = andFilters;
  }

  const [items, total] = await Promise.all([
    Url.find(query)
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * perPage)
      .limit(perPage),
    Url.countDocuments(query)
  ]);

  return {
    urls: items.map(buildUrlDto),
    pagination: {
      page: currentPage,
      limit: perPage,
      total,
      pages: Math.ceil(total / perPage) || 1
    }
  };
};

export const getUrlForUser = async ({ id, userId }) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError('Invalid URL id', 400);
  }

  const url = await Url.findOne({ _id: id, createdBy: userId });

  if (!url) {
    throw new AppError('URL not found', 404);
  }

  return buildUrlDto(url);
};

export const updateUrl = async ({ id, userId, originalUrl, expiryDate }) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError('Invalid URL id', 400);
  }

  const url = await Url.findOne({ _id: id, createdBy: userId });

  if (!url) {
    throw new AppError('URL not found', 404);
  }

  if (originalUrl !== undefined) {
    if (!isValidHttpUrl(originalUrl)) {
      throw new AppError('Only valid http and https URLs are allowed', 422);
    }

    url.originalUrl = originalUrl;
  }

  if (expiryDate !== undefined) {
    url.expiryDate = expiryDate === null || expiryDate === '' ? null : normalizeExpiryDate(expiryDate);
  }

  await url.save();

  return buildUrlDto(url);
};

export const deleteUrl = async ({ id, userId }) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError('Invalid URL id', 400);
  }

  const url = await Url.findOneAndDelete({ _id: id, createdBy: userId });

  if (!url) {
    throw new AppError('URL not found', 404);
  }

  return true;
};

export const resolveShortCode = async (shortCode) => {
  const url = await Url.findOne({ shortCode });

  if (!url) {
    throw new AppError('Short URL not found', 404);
  }

  if (url.expiryDate && url.expiryDate.getTime() <= Date.now()) {
    throw new AppError('Short URL has expired', 410);
  }

  url.clicks += 1;
  await url.save();

  return url.originalUrl;
};

export const getUserStats = async (userId) => {
  const [summary] = await Url.aggregate([
    { $match: { createdBy: new mongoose.Types.ObjectId(userId) } },
    {
      $group: {
        _id: null,
        totalUrls: { $sum: 1 },
        totalClicks: { $sum: '$clicks' },
        expiredUrls: {
          $sum: {
            $cond: [{ $and: [{ $ne: ['$expiryDate', null] }, { $lte: ['$expiryDate', new Date()] }] }, 1, 0]
          }
        }
      }
    }
  ]);

  const recentActivity = await Url.find({ createdBy: userId }).sort({ updatedAt: -1 }).limit(5);

  return {
    totalUrls: summary?.totalUrls || 0,
    totalClicks: summary?.totalClicks || 0,
    expiredUrls: summary?.expiredUrls || 0,
    activeUrls: (summary?.totalUrls || 0) - (summary?.expiredUrls || 0),
    recentActivity: recentActivity.map(buildUrlDto)
  };
};
