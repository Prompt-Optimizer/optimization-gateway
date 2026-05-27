import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

const TTL_SECONDS = 60 * 60 * 24; // 1 day

@Schema({ collection: 'users_cache' })
export class User {
  @Prop({ required: true, unique: true, alias: 'userId' })
  user_id: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  name: string;

  @Prop({ default: () => new Date(Date.now() + TTL_SECONDS * 1000) })
  expire_at: Date;
}

export type UserDocument = HydratedDocument<User>;
export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.index({ user_id: 1 }, { unique: true });
UserSchema.index({ expire_at: 1 }, { expireAfterSeconds: 0 });
