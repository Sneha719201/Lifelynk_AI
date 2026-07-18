import { Injectable } from '@nitrostack/core';

import {
    DONORS,
    PATIENTS,
    RECIPIENTS,
    type BloodGroup,
    type Donor,
    type Organ,
    type Recipient,
} from './lifelynk.data.js';

@Injectable()
export class LifeLynkService {
    getPatientRecords(patientId: string) {
        const patient = PATIENTS.find(
            (item) => item.id === patientId
        );

        if (!patient) {
            return {
                patient: null,
                records: [],
                message: `Patient not found: ${patientId}`,
            };
        }

        return {
            patient: {
                id: patient.id,
                name: patient.name,
                age: patient.age,
                bloodGroup: patient.bloodGroup,
                hospital: patient.hospital,
            },
            records: patient.records,
        };
    }

    listDonors() {
        return {
            donors: DONORS,
            totalDonors: DONORS.length,
        };
    }

    getDonor(donorId: string) {
        const donor = DONORS.find(
            (item) => item.id === donorId
        );

        if (!donor) {
            return {
                donor: null,
                message: `Donor not found: ${donorId}`,
            };
        }

        return {
            donor,
        };
    }

    matchRecipients(
        organ: Organ,
        bloodGroup: BloodGroup
    ) {
        return RECIPIENTS
            .filter(
                (recipient) =>
                    recipient.organNeeded === organ &&
                    recipient.bloodGroup === bloodGroup &&
                    recipient.hospitalReady
            )
            .sort(
                (first, second) =>
                    second.compatibilityScore -
                    first.compatibilityScore
            )
            .map((recipient) => ({
                ...recipient,
                matchExplanation:
                    this.generateMatchExplanation(recipient),
            }));
    }

    findMatchesForDonor(donorId: string, organ: Organ) {
        const donor = DONORS.find(
            (item) => item.id === donorId
        );

        if (!donor) {
            return {
                donor: null,
                matches: [],
                totalMatches: 0,
                message: `Donor not found: ${donorId}`,
            };
        }

        if (!donor.consent) {
            return {
                donor,
                matches: [],
                totalMatches: 0,
                message: 'Donor consent is not verified.',
            };
        }

        if (donor.status !== 'Available') {
            return {
                donor,
                matches: [],
                totalMatches: 0,
                message: 'Donor is not currently available.',
            };
        }

        if (!donor.organsAvailable.includes(organ)) {
            return {
                donor,
                matches: [],
                totalMatches: 0,
                message: `${organ} is not registered as available for this donor.`,
            };
        }

        const matches = this.matchRecipients(
            organ,
            donor.bloodGroup
        );

        return {
            donor,
            organ,
            matches,
            totalMatches: matches.length,
            bestMatch: matches[0] ?? null,
        };
    }

    getBestMatch(
        organ: Organ,
        bloodGroup: BloodGroup
    ) {
        const matches = this.matchRecipients(
            organ,
            bloodGroup
        );

        if (matches.length === 0) {
            return {
                bestMatch: null,
                totalMatches: 0,
                message:
                    `No ready recipient found for ${organ} ` +
                    `with blood group ${bloodGroup}.`,
            };
        }

        return {
            bestMatch: matches[0],
            totalMatches: matches.length,
        };
    }

    private generateMatchExplanation(
        recipient: Recipient
    ): string[] {
        return [
            `Organ requirement matches: ${recipient.organNeeded}`,
            `Blood group matches: ${recipient.bloodGroup}`,
            `Urgency level: ${recipient.urgency}`,
            'Receiving hospital is ready',
            `Compatibility score: ${recipient.compatibilityScore}%`,
        ];
    }
}