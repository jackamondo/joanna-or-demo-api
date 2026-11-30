exports.handler = async (event, context) => {
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      status: 'ok',
      reservationrequest_id: '123456',
      order_number: 'ORD-001',
      reservation_status_id: 'Confirmed',
      hire_from_date: '15/01/2026',
      hire_from_time: '09:00',
      hire_to_date: '20/01/2026',
      hire_to_time: '17:00',
      driver_name: 'Alex Example',
      driver_telephone: '07700900123',
      vehicle_group_abbrev: 'A',
      vehicle_group_desc: 'Small Car',
      can_cancel: true,
      can_amend: true,
      can_extend: false,
      can_offhire: false,
      login_url: 'https://example.nexusrental.co.uk/link',
      open_booking_url: 'https://example.nexusrental.co.uk/link',
    }),
  };
};
