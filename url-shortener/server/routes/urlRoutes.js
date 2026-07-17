import { Router } from 'express';
import { body, param, query } from 'express-validator';
import {
  createUrl,
  deleteUrlById,
  getMyUrls,
  getStats,
  getUrlAnalytics,
  updateUrlById
} from '../controllers/urlController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const aliasRule = /^[a-zA-Z0-9_-]+$/;
const router = Router();

router.use(protect);

router.get(
  '/my',
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
    query('search').optional().trim().isLength({ max: 120 }).withMessage('Search is too long'),
    query('expired').optional().isIn(['true', 'false']).withMessage('Expired filter must be true or false')
  ],
  validate,
  getMyUrls
);

router.get('/stats', getStats);

router.post(
  '/',
  [
    body('originalUrl').trim().isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('Valid URL with http or https is required'),
    body('customAlias')
      .optional({ checkFalsy: true })
      .trim()
      .isLength({ min: 3, max: 32 })
      .matches(aliasRule)
      .withMessage('Alias must be 3 to 32 letters, numbers, underscores, or hyphens'),
    body('expiryDate').optional({ checkFalsy: true }).isISO8601().withMessage('Expiry date must be a valid date')
  ],
  validate,
  createUrl
);

router.get('/:id', [param('id').isMongoId().withMessage('Valid URL id is required')], validate, getUrlAnalytics);

router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Valid URL id is required'),
    body('originalUrl')
      .optional()
      .trim()
      .isURL({ protocols: ['http', 'https'], require_protocol: true })
      .withMessage('Valid URL with http or https is required'),
    body('expiryDate').optional({ nullable: true, checkFalsy: true }).isISO8601().withMessage('Expiry date must be a valid date')
  ],
  validate,
  updateUrlById
);

router.delete('/:id', [param('id').isMongoId().withMessage('Valid URL id is required')], validate, deleteUrlById);

export default router;
