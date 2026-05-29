export const mockBuses = [
  {
    id: 'bus-12',
    name: 'Bus 12 - Ikeja Route',
    driver: 'Samuel O.',
    matron: 'Aisha K.',
    status: 'in_transit',
    location: [6.6018, 3.3515], // Ikeja area
    speed: 45, // km/h
    eta: '8 mins',
    studentsBoarded: 18,
    totalStudents: 24,
    nextStop: 'Allen Avenue',
    lastPing: new Date().toISOString()
  },
  {
    id: 'bus-08',
    name: 'Bus 08 - Lekki Route',
    driver: 'David N.',
    matron: 'Blessing M.',
    status: 'delayed',
    location: [6.4541, 3.4868], // Lekki area
    speed: 0,
    eta: '25 mins',
    studentsBoarded: 30,
    totalStudents: 30,
    nextStop: 'Admiralty Way',
    lastPing: new Date().toISOString()
  },
  {
    id: 'bus-05',
    name: 'Bus 05 - Yaba Route',
    driver: 'Emeka U.',
    matron: 'Chidinma O.',
    status: 'arrived',
    location: [6.5095, 3.3711], // Yaba area
    speed: 0,
    eta: 'Arrived',
    studentsBoarded: 0, // all dropped off
    totalStudents: 15,
    nextStop: 'Greenfield School',
    lastPing: new Date().toISOString()
  }
];

export const mockAlerts = [
  {
    id: 'alert-1',
    type: 'sos',
    busId: 'bus-15',
    busName: 'Bus 15 - Surulere',
    message: 'Bus Matron triggered SOS alert. Unscheduled stop exceeding 10 minutes.',
    time: new Date(Date.now() - 1000 * 60 * 2).toISOString(), // 2 mins ago
    resolved: false
  },
  {
    id: 'alert-2',
    type: 'delay',
    busId: 'bus-08',
    busName: 'Bus 08 - Lekki Route',
    message: 'Heavy traffic detected. Route ETA increased by 15 minutes.',
    time: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
    resolved: false
  }
];

export const overallMetrics = {
  activeBuses: 12,
  totalBuses: 15,
  studentsInTransit: 214,
  studentsArrived: 85,
  totalStudents: 310,
  sosAlerts: 1
};
