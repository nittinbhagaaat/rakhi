import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPhoto {
  url: string;
  publicId?: string;
  order: number;
  alt?: string;
}

export interface ISurprise extends Document {
  slug: string;
  creator: {
    name: string;
  };
  recipient: {
    name: string;
    type: 'brother' | 'sister';
  };
  note: string;
  rakhiTemplate: 'classic' | 'golden' | 'floral' | 'fun' | 'magical';
  virtualGift: 'flower' | 'chocolate' | 'award' | 'crown' | 'mystery' | 'wish-star';
  photos: IPhoto[];
  status: 'draft' | 'published';
  createdAt: Date;
  updatedAt: Date;
}

const PhotoSchema = new Schema<IPhoto>({
  url: { type: String, required: true },
  publicId: { type: String },
  order: { type: Number, required: true },
  alt: { type: String },
});

const SurpriseSchema = new Schema<ISurprise>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    creator: {
      name: { type: String, required: true, trim: true },
    },
    recipient: {
      name: { type: String, required: true, trim: true },
      type: { type: String, enum: ['brother', 'sister'], required: true },
    },
    note: { type: String, required: true },
    rakhiTemplate: {
      type: String,
      enum: ['classic', 'golden', 'floral', 'fun', 'magical'],
      required: true,
    },
    virtualGift: {
      type: String,
      enum: ['flower', 'chocolate', 'award', 'crown', 'mystery', 'wish-star'],
      required: true,
    },
    photos: { type: [PhotoSchema], default: [] },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  },
  {
    timestamps: true,
  }
);

// Add index on createdAt for sorting / cleanup purposes
SurpriseSchema.index({ createdAt: -1 });

const Surprise: Model<ISurprise> =
  mongoose.models.Surprise || mongoose.model<ISurprise>('Surprise', SurpriseSchema);

export default Surprise;
