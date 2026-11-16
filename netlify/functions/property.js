exports.handler = async (event, context) => {
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*', // CORS support
    },
    body: JSON.stringify({
      "property": {
          "address": {
            "postcode": "TS274RN",
            "address_line_one": "24 Hutton Crescent",
            "address_line_2": "Hutton Henry"
          },
        "status": "Subject to contract"
      }
    })
  };
}; 
