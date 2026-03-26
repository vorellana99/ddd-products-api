import { AggregateRoot } from '@shared/domain/aggregate-root.base';
import { ProductId } from '../value-objects/product-id.vo';
import { ProductName } from '../value-objects/product-name.vo';
import { ProductDescription } from '../value-objects/product-description.vo';
import { Money } from '../value-objects/money.vo';
import { Stock } from '../value-objects/stock.vo';
import { Sku } from '../value-objects/sku.vo';
import { ProductCategory } from '../value-objects/product-category.vo';
import { ProductStatus, ProductStatusEnum } from '../value-objects/product-status.vo';
import { ProductImage } from '../value-objects/product-image.vo';
import { ProductCreatedEvent } from '../events/product-created.event';
import { ProductUpdatedEvent } from '../events/product-updated.event';
import { ProductDeactivatedEvent } from '../events/product-deactivated.event';
import { ProductDeletedEvent } from '../events/product-deleted.event';

export interface ProductProps {
  id: ProductId;
  name: ProductName;
  description: ProductDescription;
  price: Money;
  stock: Stock;
  sku: Sku;
  category: ProductCategory;
  status: ProductStatus;
  images: ProductImage[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface CreateProductProps {
  name: ProductName;
  description: ProductDescription;
  price: Money;
  stock: Stock;
  sku: Sku;
  category: ProductCategory;
  images: ProductImage[];
}

export interface UpdateProductProps {
  name?: ProductName;
  description?: ProductDescription;
  price?: Money;
  stock?: Stock;
  category?: ProductCategory;
  images?: ProductImage[];
}

export class Product extends AggregateRoot {
  private readonly _id: ProductId;
  private _name: ProductName;
  private _description: ProductDescription;
  private _price: Money;
  private _stock: Stock;
  private readonly _sku: Sku;
  private _category: ProductCategory;
  private _status: ProductStatus;
  private _images: ProductImage[];
  private readonly _createdAt: Date;
  private _updatedAt: Date;
  private _deletedAt: Date | null;

  private constructor(props: ProductProps) {
    super();
    this._id = props.id;
    this._name = props.name;
    this._description = props.description;
    this._price = props.price;
    this._stock = props.stock;
    this._sku = props.sku;
    this._category = props.category;
    this._status = props.status;
    this._images = props.images;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
    this._deletedAt = props.deletedAt;
  }

  // --- Factory methods ---

  static create(props: CreateProductProps): Product {
    const product = new Product({
      ...props,
      id: ProductId.generate(),
      status: ProductStatus.create(ProductStatusEnum.ACTIVE),
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    });

    product.addDomainEvent(
      new ProductCreatedEvent(
        product._id.value,
        product._name.value,
        product._sku.value,
      ),
    );

    return product;
  }

  static reconstitute(props: ProductProps): Product {
    return new Product(props);
  }

  // --- Domain behaviors ---

  update(props: UpdateProductProps): void {
    const updatedFields: string[] = [];

    if (props.name !== undefined) {
      this._name = props.name;
      updatedFields.push('name');
    }
    if (props.description !== undefined) {
      this._description = props.description;
      updatedFields.push('description');
    }
    if (props.price !== undefined) {
      this._price = props.price;
      updatedFields.push('price');
    }
    if (props.stock !== undefined) {
      this._stock = props.stock;
      updatedFields.push('stock');
    }
    if (props.category !== undefined) {
      this._category = props.category;
      updatedFields.push('category');
    }
    if (props.images !== undefined) {
      this._images = props.images;
      updatedFields.push('images');
    }

    if (updatedFields.length === 0) return;

    this._updatedAt = new Date();
    this.addDomainEvent(new ProductUpdatedEvent(this._id.value, updatedFields));
  }

  deactivate(): void {
    this._status = ProductStatus.create(ProductStatusEnum.INACTIVE);
    this._updatedAt = new Date();
    this.addDomainEvent(new ProductDeactivatedEvent(this._id.value));
  }

  softDelete(): void {
    this._deletedAt = new Date();
    this._updatedAt = new Date();
    this.addDomainEvent(new ProductDeletedEvent(this._id.value));
  }

  // --- Queries ---

  isDeleted(): boolean {
    return this._deletedAt !== null;
  }

  isActive(): boolean {
    return this._status.isActive();
  }

  // --- Getters ---

  get id(): ProductId {
    return this._id;
  }

  get name(): ProductName {
    return this._name;
  }

  get description(): ProductDescription {
    return this._description;
  }

  get price(): Money {
    return this._price;
  }

  get stock(): Stock {
    return this._stock;
  }

  get sku(): Sku {
    return this._sku;
  }

  get category(): ProductCategory {
    return this._category;
  }

  get status(): ProductStatus {
    return this._status;
  }

  get images(): ProductImage[] {
    return [...this._images];
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  get deletedAt(): Date | null {
    return this._deletedAt;
  }
}
