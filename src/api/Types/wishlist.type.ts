export type WishlistProduct = {
  _id: string;
  id?: string;
  title: string;
  price: number;
  priceAfterDiscount?: number; 
  imageCover?: string;
  quantity: number;
  ratingsAverage?: number;
  category?: { _id: string; name: string };
  brand?: { _id: string; name: string };
};

export type WishlistResponse = {
  status: string;
  count: number;
  data: WishlistProduct[];
};