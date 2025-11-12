/**
 * User Model (In-memory storage)
 * For production, replace with database (MongoDB, PostgreSQL, etc.)
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory user storage
const users = new Map();

// Default admin user
const defaultAdmin = {
  id: 'admin-1',
  username: 'admin',
  email: 'admin@amagi.com',
  password: bcrypt.hashSync('admin123', 10), // Change in production!
  role: 'admin',
  createdAt: new Date().toISOString(),
  isActive: true,
};

users.set(defaultAdmin.id, defaultAdmin);

class UserModel {
  /**
   * Create new user
   */
  static create(userData) {
    const id = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const hashedPassword = bcrypt.hashSync(userData.password, 10);
    
    const user = {
      id,
      username: userData.username,
      email: userData.email,
      password: hashedPassword,
      role: userData.role || 'client',
      createdAt: new Date().toISOString(),
      isActive: true,
      settings: userData.settings || {},
    };

    users.set(id, user);
    return this.sanitizeUser(user);
  }

  /**
   * Find user by ID
   */
  static findById(id) {
    const user = users.get(id);
    return user ? this.sanitizeUser(user) : null;
  }

  /**
   * Find user by username or email
   */
  static findByUsername(username) {
    for (const user of users.values()) {
      if (user.username === username || user.email === username) {
        return user;
      }
    }
    return null;
  }

  /**
   * Verify password
   */
  static verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compareSync(plainPassword, hashedPassword);
  }

  /**
   * Generate JWT token
   */
  static generateToken(user) {
    const payload = {
      id: user.id,
      username: user.username,
      role: user.role,
    };

    return jwt.sign(payload, process.env.JWT_SECRET || 'amagi-secret-key', {
      expiresIn: '24h',
    });
  }

  /**
   * Get all users (admin only)
   */
  static getAllUsers() {
    return Array.from(users.values()).map(user => this.sanitizeUser(user));
  }

  /**
   * Update user
   */
  static update(id, updates) {
    const user = users.get(id);
    if (!user) return null;

    if (updates.password) {
      updates.password = bcrypt.hashSync(updates.password, 10);
    }

    const updatedUser = { ...user, ...updates };
    users.set(id, updatedUser);
    return this.sanitizeUser(updatedUser);
  }

  /**
   * Delete user
   */
  static delete(id) {
    return users.delete(id);
  }

  /**
   * Remove password from user object
   */
  static sanitizeUser(user) {
    const { password, ...sanitized } = user;
    return sanitized;
  }
}

module.exports = UserModel;
