// services/fetchProducts.ts

import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL;
const CK = process.env.NEXT_PUBLIC_WOOCOMMERCE_CK;
const CS = process.env.NEXT_PUBLIC_WOOCOMMERCE_CS;

export async function fetchCategories() {
  
  const res = await axios.get(`${API_URL}/wp-json/wc/v3/products/categories`, {
    params: {
      consumer_key: CK,
      consumer_secret: CS,
    },
  });
  return res.data;
}
