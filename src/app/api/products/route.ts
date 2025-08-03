// // // // // export async function GET() {
// // // // //   const url = new URL(`${process.env.WOOCOMMERCE_URL}/wp-json/wc/v3/products`);
// // // // //   url.searchParams.append('consumer_key', process.env.WOOCOMMERCE_CK!);
// // // // //   url.searchParams.append('consumer_secret', process.env.WOOCOMMERCE_CS!);

// // // // //   const res = await fetch(url.toString());
// // // // //   const data = await res.json();
// // // // //   return Response.json(data);
// // // // // }

// // // // export async function GET() {
// // // //   console.log(process.env.WOOCOMMERCE_CK);
// // // //   const auth = Buffer.from(
// // // //     `${process.env.WOOCOMMERCE_CK}:${process.env.WOOCOMMERCE_CS}`
// // // //   ).toString('base64');

// // // //   const res = await fetch(`${process.env.WOOCOMMERCE_URL}/wp-json/wc/v3/products`, {
// // // //     headers: {
// // // //       Authorization: `Basic ${auth}`,

// // // //     },
// // // //   });
  
// // // //   const data = await res.json();
// // // //   return Response.json(data);
  
// // // // }



// // // export async function GET() {
// // //   const { WOOCOMMERCE_URL, WOOCOMMERCE_CK, WOOCOMMERCE_CS } = process.env;

// // //   if (!WOOCOMMERCE_URL || !WOOCOMMERCE_CK || !WOOCOMMERCE_CS) {
// // //     return new Response(JSON.stringify({ error: 'Missing WooCommerce env variables' }), { status: 500 });
// // //   }

// // //   const auth = Buffer.from(`${WOOCOMMERCE_CK}:${WOOCOMMERCE_CS}`).toString('base64');

// // //   // Build the URL for categories endpoint
// // //   const url = `${WOOCOMMERCE_URL}/wp-json/wc/v3/products/categories`;

// // //   try {
// // //     const res = await fetch(url, {
// // //       headers: {
// // //         Authorization: `Basic ${auth}`,
// // //       },
// // //     });

// // //     if (!res.ok) {
// // //       // WooCommerce might return 401 or 403 here — forward the error
// // //       return new Response(JSON.stringify({ error: 'Failed to fetch categories', status: res.status }), {
// // //         status: res.status,
// // //       });
// // //     }

// // //     const data = await res.json();
// // //     return new Response(JSON.stringify(data), {
// // //       status: 200,
// // //       headers: { 'Content-Type': 'application/json' },
// // //     });
// // //   } catch (error) {
// // //     return new Response(JSON.stringify({ error: 'Internal server error', details: error.message }), { status: 500 });
// // //   }
// // // }


// // export async function GET() {
// //   const { WOOCOMMERCE_URL, WOOCOMMERCE_CK, WOOCOMMERCE_CS } = process.env;

// //   console.log('Woo URL:', WOOCOMMERCE_URL);
// //   console.log('CK:', WOOCOMMERCE_CK ? WOOCOMMERCE_CK.slice(0, 5) + '...' : 'missing');
// //   console.log('CS:', WOOCOMMERCE_CS ? WOOCOMMERCE_CS.slice(0, 5) + '...' : 'missing');

// //   if (!WOOCOMMERCE_URL || !WOOCOMMERCE_CK || !WOOCOMMERCE_CS) {
// //     return new Response(
// //       JSON.stringify({ error: 'Missing WooCommerce environment variables' }),
// //       { status: 500, headers: { 'Content-Type': 'application/json' } }
// //     );
// //   }

// //   const auth = Buffer.from(`${WOOCOMMERCE_CK}:${WOOCOMMERCE_CS}`).toString('base64');

// //   try {
// //     const res = await fetch(`${WOOCOMMERCE_URL}/wp-json/wc/v3/products/categories`, {
// //       headers: {
// //         Authorization: `Basic ${auth}`,
// //       },
// //     });

// //     if (!res.ok) {
// //       let errorData;
// //       try {
// //         errorData = await res.json();
// //       } catch {
// //         errorData = { message: 'Non-JSON error response' };
// //       }

// //       return new Response(
// //         JSON.stringify({ error: 'WooCommerce API error', status: res.status, details: errorData }),
// //         { status: res.status, headers: { 'Content-Type': 'application/json' } }
// //       );
// //     }

// //     const data = await res.json();

// //     return new Response(JSON.stringify(data), {
// //       status: 200,
// //       headers: { 'Content-Type': 'application/json' },
// //     });
// //   } catch (error) {
// //     return new Response(
// //       JSON.stringify({ error: 'Internal server error', details: (error as Error).message }),
// //       { status: 500, headers: { 'Content-Type': 'application/json' } }
// //     );
// //   }
// // }


// export async function GET() {
//   const { WOOCOMMERCE_URL, WOOCOMMERCE_CK, WOOCOMMERCE_CS } = process.env;

//   if (!WOOCOMMERCE_URL || !WOOCOMMERCE_CK || !WOOCOMMERCE_CS) {
//     return new Response(
//       JSON.stringify({ error: 'Missing WooCommerce environment variables' }),
//       { status: 500, headers: { 'Content-Type': 'application/json' } }
//     );
//   }

//   const url = new URL(`${WOOCOMMERCE_URL}/wp-json/wc/v3/products/categories`);
//   url.searchParams.append('consumer_key', WOOCOMMERCE_CK);
//   url.searchParams.append('consumer_secret', WOOCOMMERCE_CS);

//   try {
//     const res = await fetch(url.toString());

//     if (!res.ok) {
//       let errorData;
//       try {
//         errorData = await res.json();
//       } catch {
//         errorData = { message: 'Non-JSON error response' };
//       }

//       return new Response(
//         JSON.stringify({ error: 'WooCommerce API error', status: res.status, details: errorData }),
//         { status: res.status, headers: { 'Content-Type': 'application/json' } }
//       );
//     }

//     const data = await res.json();

//     return new Response(JSON.stringify(data), {
//       status: 200,
//       headers: { 'Content-Type': 'application/json' },
//     });
//   } catch (error) {
//     return new Response(
//       JSON.stringify({ error: 'Internal server error', details: (error as Error).message }),
//       { status: 500, headers: { 'Content-Type': 'application/json' } }
//     );
//   }
// }


export async function GET() {
  const { WOOCOMMERCE_URL, WOOCOMMERCE_CK, WOOCOMMERCE_CS } = process.env;

  if (!WOOCOMMERCE_URL || !WOOCOMMERCE_CK || !WOOCOMMERCE_CS) {
    return new Response(
      JSON.stringify({ error: 'Missing WooCommerce environment variables' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const url = new URL(`${WOOCOMMERCE_URL}/wp-json/wc/v3/products/categories`);
  url.searchParams.append('consumer_key', WOOCOMMERCE_CK);
  url.searchParams.append('consumer_secret', WOOCOMMERCE_CS);

  try {
    const res = await fetch(url.toString());

    if (!res.ok) {
      let errorData;
      try {
        errorData = await res.json();
      } catch {
        errorData = { message: 'Non-JSON error response' };
      }

      return new Response(
        JSON.stringify({ error: 'WooCommerce API error', status: res.status, details: errorData }),
        { status: res.status, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const data = await res.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: (error as Error).message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
