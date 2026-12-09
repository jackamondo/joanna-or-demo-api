exports.handler = async (event, context) => {
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*', // CORS support
    },
    body: JSON.stringify({
      "delayRepay": {
        "verified": "Found",
        "depot": "123 Bus Depot Ave",
        "postcode": "SR8 4BD"
      }
    })
  };
}; 
