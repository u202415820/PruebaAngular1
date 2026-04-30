export interface FlavorsResponse {
  items: FlavorResource[];
  totalCount: number;
}


export interface FlavorResource {
  beanId: number;
  flavorName: string;
  description: string;
  ingredients: string;
  colorGroup: string;
  backgroundColor: string;
  imageUrl: string;
}
