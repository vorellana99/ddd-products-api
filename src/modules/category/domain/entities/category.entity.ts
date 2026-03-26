import { v4 as uuidv4 } from 'uuid';

export interface CategoryProps {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface CreateCategoryProps {
  name: string;
  description?: string;
}

export interface UpdateCategoryProps {
  name?: string;
  description?: string;
}

export class Category {
  private readonly _id: string;
  private _name: string;
  private _description: string;
  private _isActive: boolean;
  private readonly _createdAt: Date;
  private _updatedAt: Date;
  private _deletedAt: Date | null;

  private constructor(props: CategoryProps) {
    this._id = props.id;
    this._name = props.name;
    this._description = props.description;
    this._isActive = props.isActive;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
    this._deletedAt = props.deletedAt;
  }

  // --- Factory methods ---

  static create(props: CreateCategoryProps): Category {
    Category.validateName(props.name);

    return new Category({
      id: uuidv4(),
      name: props.name.trim(),
      description: props.description?.trim() ?? '',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    });
  }

  static reconstitute(props: CategoryProps): Category {
    return new Category(props);
  }

  // --- Domain behaviors ---

  update(props: UpdateCategoryProps): void {
    if (props.name !== undefined) {
      Category.validateName(props.name);
      this._name = props.name.trim();
    }
    if (props.description !== undefined) {
      this._description = props.description.trim();
    }
    this._updatedAt = new Date();
  }

  softDelete(): void {
    this._deletedAt = new Date();
    this._updatedAt = new Date();
  }

  // --- Queries ---

  isDeleted(): boolean {
    return this._deletedAt !== null;
  }

  // --- Private validation ---

  private static validateName(name: string): void {
    if (!name || name.trim().length < 2) {
      throw new Error('Category name must be at least 2 characters');
    }
    if (name.trim().length > 50) {
      throw new Error('Category name must be at most 50 characters');
    }
  }

  // --- Getters ---

  get id(): string { return this._id; }
  get name(): string { return this._name; }
  get description(): string { return this._description; }
  get isActive(): boolean { return this._isActive; }
  get createdAt(): Date { return this._createdAt; }
  get updatedAt(): Date { return this._updatedAt; }
  get deletedAt(): Date | null { return this._deletedAt; }
}
