export const RESPONSE_MESSAGES = {
  AUTH: {
    LOGIN: 'Login successful',
    LOGOUT: 'Logout successful',
    REGISTER: 'Registration successful',
  },

  USER: {
    CREATED: 'User created successfully',
    UPDATED: 'User updated successfully',
    DELETED: 'User deleted successfully',
    FETCHED: 'Users fetched successfully',
  },

  PRODUCT: {
    CREATED: 'Product created successfully',
    UPDATED: 'Product updated successfully',
    DELETED: 'Product deleted successfully',
    FETCHED: 'Products fetched successfully',
  },

  ORDER: {
    CREATED: 'Order created successfully',
    UPDATED: 'Order updated successfully',
    FETCHED: 'Orders fetched successfully',
  },
} as const;