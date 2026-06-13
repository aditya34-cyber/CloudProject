/**
 * Repository pattern — the only place that talks to the User model.
 * Keeps services free of Mongoose details (Dependency Inversion).
 */
import { User, IUser } from "../models/User";

export const userRepo = {
  findByEmail: (email: string) => User.findOne({ email }),
  findById: (id: string) => User.findById(id),
  create: (data: Partial<IUser>) => User.create(data),
  update: (id: string, patch: Partial<IUser>) =>
    User.findByIdAndUpdate(id, patch, { new: true }),
};
