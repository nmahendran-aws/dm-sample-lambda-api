exports.handler = async (event) => {
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      ok: true,
      target: 'LAMBDA_API_GATEWAY',
      path: event?.rawPath || event?.path || '/',
    }),
  };
};
