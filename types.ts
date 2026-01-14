
export enum DocType {
  NIC = 'National ID',
  DRIVING_LICENSE = 'Driving License',
  PASSPORT = 'Passport',
  OTHER = 'Other Document'
}

export enum DocStatus {
  LOST = 'Lost',
  FOUND = 'Found',
  CLAIMED = 'Claimed',
  RETURNED = 'Returned',
  DELIVERING = 'In Transit'
}

export interface DocumentRecord {
  id: string;
  type: DocType;
  idNumber: string;
  ownerName: string;
  district: string;
  dateReported: string;
  status: DocStatus;
  maskedId: string;
  description?: string;
}

export interface Stats {
  returned: number;
  activeListings: number;
  usersJoined: number;
}
