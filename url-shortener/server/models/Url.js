import mongoose from 'mongoose';

const urlSchema = new mongoose.Schema(
  {
    originalUrl: {
      type: String,
      required: [true, 'Original URL is required'],
      trim: true
    },
    shortCode: {
      type: String,
      required: [true, 'Short code is required'],
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 32,
      match: [/^[a-zA-Z0-9_-]+$/, 'Short code can only contain letters, numbers, underscores, and hyphens']
    },
    customAlias: {
      type: String,
      trim: true,
      maxlength: 32,
      default: null
    },
    clicks: {
      type: Number,
      default: 0,
      min: 0
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    expiryDate: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

urlSchema.index({ createdBy: 1, createdAt: -1 });
urlSchema.index({ originalUrl: 'text', shortCode: 'text', customAlias: 'text' });

urlSchema.virtual('isExpired').get(function isExpired() {
  return Boolean(this.expiryDate && this.expiryDate.getTime() <= Date.now());
});

urlSchema.set('toJSON', { virtuals: true });
urlSchema.set('toObject', { virtuals: true });

export const Url = mongoose.model('Url', urlSchema);
