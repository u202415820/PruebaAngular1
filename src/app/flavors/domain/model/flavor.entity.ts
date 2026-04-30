
export class Flavor {
  beanId: number;
  flavorName: string;
  description: string;
  ingredients: string;
  colorGroup: string;
  backgroundColor: string;
  imageUrl: string;

  constructor() {
    this.beanId = 0;
    this.flavorName = '';
    this.description = '';
    this.ingredients = '';
    this.colorGroup = '';
    this.backgroundColor = '';
    this.imageUrl = '';
  }
}
