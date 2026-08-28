import mongoose, { model, models, Schema } from "mongoose";

export interface IVideo {
  _id?: mongoose.Types.ObjectId;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  owner: mongoose.Types.ObjectId;
  isPrivate: boolean;
  controls?: boolean;
  transformation?: {
    width: number;
    height: number;
    quality?: number;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

const videoSchema = new Schema<IVideo>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    videoUrl: {
      type: String,
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: true,
    },
    owner: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    isPrivate: {
      type: Boolean,
      default: false,
    },
    controls: {
      type: Boolean,
      default: true,
    },
    transformation: {
      width: { type: Number, default: 1080 },
      height: { type: Number, default: 1920 },
      quality: { type: Number, min: 1, max: 100 },
    },
  },
  { timestamps: true },
);

const Video = models?.Video || model<IVideo>("Video", videoSchema);

export { Video };
