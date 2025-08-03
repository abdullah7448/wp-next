// import axios from 'axios';

// const wcClient = axios.create({
//   baseURL: `${process.env.NEXT_PUBLIC_WP_BASE_URL}/wp-json/wc/v3`,
//   auth: {
//     username: process.env.WC_CONSUMER_KEY || '',
//     password: process.env.WC_CONSUMER_SECRET || '',
//   },
// });

// export default wcClient;

import axios from 'axios';
import https from 'https';

const wcClient = axios.create({
  baseURL: 'https://localhost/storeapix/wp-app/wp-json/wc/v3',
  auth: {
    username: process.env.WC_CONSUMER_KEY || '',
    password: process.env.WC_CONSUMER_SECRET || '',
  },
  httpsAgent: new https.Agent({
    rejectUnauthorized: false, // ❗ Only for local dev with self-signed certs
  }),
});

export default wcClient;

