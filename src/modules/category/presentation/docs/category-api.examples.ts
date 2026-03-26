export const EXAMPLE_CATEGORY_UUID = 'b5cc289e-9bf9-4888-ab12-bce4e7654103';

export const CATEGORY_FIELD = {
  id: {
    example: EXAMPLE_CATEGORY_UUID,
    description: 'Category UUID',
  },
  name: {
    example: 'Electronics',
    description: 'Category name (2–50 characters, must be unique)',
  },
  description: {
    example: 'Electronic devices and accessories.',
    description: 'Optional category description',
  },
  isActive: {
    example: true,
    description: 'Whether this category is active',
  },
  createdAt: { example: '2026-03-26T00:00:00.000Z' },
  updatedAt: { example: '2026-03-26T12:00:00.000Z' },
  deletedAt: { example: null, nullable: true },
  total:  { example: 8,  description: 'Total number of categories (excluding deleted)' },
  limit:  { example: 10, description: 'Number of results per page' },
  offset: { example: 0,  description: 'Number of results skipped' },
};

export const CATEGORY_ERROR = {
  validation: {
    example: {
      statusCode: 400,
      message: ['name must be longer than or equal to 2 characters'],
      error: 'Bad Request',
    },
  },
  notFound: {
    example: {
      statusCode: 404,
      error: 'Not Found',
      message: `Category with id "${EXAMPLE_CATEGORY_UUID}" not found`,
    },
  },
  conflict: {
    example: {
      statusCode: 409,
      error: 'Conflict',
      message: 'Category with name "Electronics" already exists',
    },
  },
  domain: {
    example: {
      statusCode: 422,
      error: 'Unprocessable Entity',
      message: 'Category name must be at least 2 characters',
    },
  },
};
