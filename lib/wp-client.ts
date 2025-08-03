import axios from 'axios';

const token = Buffer.from(
  `${process.env.WP_USERNAME}:${process.env.WP_APP_PASSWORD}`
).toString('base64');

const wpClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_WP_BASE_URL}/wp-json/wp/v2`,
  headers: {
    Authorization: `Basic ${token}`,
  },
});

export default wpClient;
