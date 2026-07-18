export type BloodGroup =
    | 'A+'
    | 'A-'
    | 'B+'
    | 'B-'
    | 'AB+'
    | 'AB-'
    | 'O+'
    | 'O-';

export type Organ = 'kidney' | 'liver' | 'heart' | 'lung';

export interface Donor {
    id: string;
    name: string;
    age: number;
    bloodGroup: BloodGroup;
    organsAvailable: Organ[];
    hospital: string;
    consent: boolean;
    status: 'Available' | 'Pending';
}

export interface Recipient {
    patientId: string;
    name: string;
    age: number;
    organNeeded: Organ;
    bloodGroup: BloodGroup;
    urgency: 'Critical' | 'High' | 'Medium';
    hospital: string;
    hospitalReady: boolean;
    compatibilityScore: number;
}

export interface MedicalRecord {
    id: string;
    type: string;
    fileName: string;
    date: string;
    status: 'Available' | 'Pending';
}

export interface Patient {
    id: string;
    name: string;
    age: number;
    bloodGroup: BloodGroup;
    hospital: string;
    records: MedicalRecord[];
}

export const DONORS: Donor[] = [
    {
        id: 'D-1001',
        name: 'Ravi Kumar',
        age: 34,
        bloodGroup: 'O+',
        organsAvailable: ['kidney', 'liver'],
        hospital: 'Amrita Hospital Kochi',
        consent: true,
        status: 'Available',
    },
    {
        id: 'D-1002',
        name: 'Neha Thomas',
        age: 29,
        bloodGroup: 'A+',
        organsAvailable: ['liver'],
        hospital: 'Aster Medcity Kochi',
        consent: true,
        status: 'Available',
    },
];

export const RECIPIENTS: Recipient[] = [
    {
        patientId: 'LL-P-1001',
        name: 'Ananya Nair',
        age: 42,
        organNeeded: 'kidney',
        bloodGroup: 'O+',
        urgency: 'High',
        hospital: 'Amrita Hospital Kochi',
        hospitalReady: true,
        compatibilityScore: 94,
    },
    {
        patientId: 'LL-P-1003',
        name: 'Arjun Kumar',
        age: 35,
        organNeeded: 'kidney',
        bloodGroup: 'O+',
        urgency: 'Medium',
        hospital: 'Aster Medcity Kochi',
        hospitalReady: true,
        compatibilityScore: 88,
    },
    {
        patientId: 'LL-P-1004',
        name: 'Meera Joseph',
        age: 39,
        organNeeded: 'liver',
        bloodGroup: 'A+',
        urgency: 'Critical',
        hospital: 'Rajagiri Hospital Kochi',
        hospitalReady: true,
        compatibilityScore: 91,
    },
];

export const PATIENTS: Patient[] = [
    {
        id: 'LL-P-1001',
        name: 'Ananya Nair',
        age: 42,
        bloodGroup: 'O+',
        hospital: 'Amrita Hospital Kochi',
        records: [
            {
                id: 'R-1001',
                type: 'Blood Test',
                fileName: 'blood-report-july.pdf',
                date: '2026-07-12',
                status: 'Available',
            },
            {
                id: 'R-1002',
                type: 'Kidney Function Test',
                fileName: 'kidney-function-report.pdf',
                date: '2026-06-25',
                status: 'Available',
            },
        ],
    },
    {
        id: 'LL-P-1002',
        name: 'Rahul Menon',
        age: 35,
        bloodGroup: 'A+',
        hospital: 'Aster Medcity Kochi',
        records: [
            {
                id: 'R-1003',
                type: 'Liver Function Test',
                fileName: 'liver-function-report.pdf',
                date: '2026-07-10',
                status: 'Available',
            },
        ],
    },
];