
import { DocType, DocStatus, DocumentRecord } from './types';

const maskId = (id: string) => {
  if (id.length < 5) return id;
  const start = id.slice(0, 3);
  const end = id.slice(-2);
  return `${start}***${end}`;
};

export const MOCK_DOCUMENTS: DocumentRecord[] = [
  {
    id: '1',
    type: DocType.NIC,
    idNumber: '199845602V',
    maskedId: maskId('199845602V'),
    ownerName: 'Asiri Perera',
    district: 'Colombo',
    dateReported: '2023-10-25',
    status: DocStatus.FOUND,
    description: 'Found near Pettah Railway Station.'
  },
  {
    id: '2',
    type: DocType.PASSPORT,
    idNumber: 'N4588231',
    maskedId: maskId('N4588231'),
    ownerName: 'Jane Smith',
    district: 'Galle',
    dateReported: '2023-11-02',
    status: DocStatus.FOUND,
    description: 'Left at a hotel reception in Hikkaduwa.'
  },
  {
    id: '3',
    type: DocType.DRIVING_LICENSE,
    idNumber: 'B8223910',
    maskedId: maskId('B8223910'),
    ownerName: 'Kamal Silva',
    district: 'Kandy',
    dateReported: '2023-11-15',
    status: DocStatus.LOST,
    description: 'Lost somewhere around Kandy City Center.'
  },
  {
    id: '4',
    type: DocType.NIC,
    idNumber: '200185933V',
    maskedId: maskId('200185933V'),
    ownerName: 'Fathima Rizvi',
    district: 'Negombo',
    dateReported: '2023-11-18',
    status: DocStatus.FOUND,
  },
  {
    id: '5',
    type: DocType.DRIVING_LICENSE,
    idNumber: 'A1234567',
    maskedId: maskId('A1234567'),
    ownerName: 'Michael Corleone',
    district: 'Colombo',
    dateReported: '2023-11-20',
    status: DocStatus.DELIVERING,
  }
];

export const APP_STATS = {
  returned: 1240,
  activeListings: 432,
  usersJoined: 8500
};
