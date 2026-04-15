import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductService {
  private products: any[] = [
    {
      id: 1,
      name: 'iPhone 15',
      description: 'Apple smartfon',
      price: 12000000,
      quantity: 10,
    },
    {
      id: 2,
      name: 'Samsung S24',
      description: 'Samsung smartfon',
      price: 9000000,
      quantity: 15,
    },
  ];

  // Barcha productlarni olish
  getAll() {
    return this.products;
  }

  // Bitta productni olish
  getOne(id: number) {
    const product = this.products.find((p) => p.id === id);

    if (!product) {
      throw new NotFoundException(`${id} - ID li product topilmadi`);
    }

    return product;
  }

  // Yangi product qo'shish
  create(dto: CreateProductDto) {
    const newProduct = {
      id: this.products.length + 1,
      ...dto,
    };

    this.products.push(newProduct);
    return newProduct;
  }

  // Productni yangilash
  update(id: number, dto: Partial<CreateProductDto>) {
    const index = this.products.findIndex((p) => p.id === id);

    if (index === -1) {
      throw new NotFoundException(`${id} - ID li product topilmadi`);
    }

    this.products[index] = {
      ...this.products[index],
      ...dto,
    };

    return this.products[index];
  }

  // Productni o'chirish
  delete(id: number) {
    const index = this.products.findIndex((p) => p.id === id);

    if (index === -1) {
      throw new NotFoundException(`${id} - ID li product topilmadi`);
    }

    this.products.splice(index, 1);
    return { message: `${id} - ID li product o'chirildi` };
  }
}