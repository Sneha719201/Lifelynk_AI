import {
    ExecutionContext,
    Injectable,
    ToolDecorator as Tool,
    Widget,
    z,
} from '@nitrostack/core';

import { LifeLynkService } from './lifelynk.service.js';

const BloodGroupSchema = z.enum([
    'A+',
    'A-',
    'B+',
    'B-',
    'AB+',
    'AB-',
    'O+',
    'O-',
]);

const OrganSchema = z.enum([
    'kidney',
    'liver',
    'heart',
    'lung',
]);

const PatientRecordsSchema = z.object({
    patientId: z
        .string()
        .describe('Patient ID, for example LL-P-1001'),
});

const DonorSchema = z.object({
    donorId: z
        .string()
        .describe('Donor ID, for example D-1001'),
});

const DonorMatchingSchema = z.object({
    organ: OrganSchema.describe(
        'Organ available for donation'
    ),
    bloodGroup: BloodGroupSchema.describe(
        'Blood group of the donor'
    ),
});

const MatchByDonorSchema = z.object({
    donorId: z
        .string()
        .describe('Donor ID, for example D-1001'),
    organ: OrganSchema.describe(
        'Organ to match from this donor'
    ),
});

@Injectable({ deps: [LifeLynkService] })
export class LifeLynkTools {
    constructor(
        private readonly lifeLynkService: LifeLynkService
    ) {}

    @Tool({
        name: 'list_donors',
        title: 'List Registered Donors',
        description:
            'List all registered LifeLynk organ donors',
        inputSchema: z.object({}),
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
        },
    })
    @Widget('lifelynk-list')
    async listDonors(
        _args: Record<string, never>,
        ctx: ExecutionContext
    ) {
        const result = this.lifeLynkService.listDonors();

        ctx.logger.info('Registered donors retrieved', {
            totalDonors: result.totalDonors,
        });

        return {
            ...result,
            widgetUri: 'ui://widget/next-lifelynk-list.html',
        };
    }

    @Tool({
        name: 'get_donor',
        title: 'Get Donor',
        description:
            'Retrieve a registered donor using the donor ID',
        inputSchema: DonorSchema,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
        },
    })
    async getDonor(
        args: z.infer<typeof DonorSchema>,
        ctx: ExecutionContext
    ) {
        const result = this.lifeLynkService.getDonor(
            args.donorId
        );

        ctx.logger.info('Donor search completed', {
            donorId: args.donorId,
        });

        return result;
    }

    @Tool({
        name: 'get_patient_records',
        title: 'Get Patient Records',
        description:
            'Retrieve medical records for a LifeLynk patient',
        inputSchema: PatientRecordsSchema,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
        },
    })
    async getPatientRecords(
        args: z.infer<typeof PatientRecordsSchema>,
        ctx: ExecutionContext
    ) {
        const result =
            this.lifeLynkService.getPatientRecords(
                args.patientId
            );

        ctx.logger.info('Patient records retrieved', {
            patientId: args.patientId,
            totalRecords: result.records.length,
        });

        return result;
    }

    @Tool({
        name: 'match_donor_recipient',
        title: 'Match Donor and Recipient',
        description:
            'Find recipients using organ type, blood group, urgency and hospital readiness',
        inputSchema: DonorMatchingSchema,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
        },
    })
    async matchDonorRecipient(
        args: z.infer<typeof DonorMatchingSchema>,
        ctx: ExecutionContext
    ) {
        const matches =
            this.lifeLynkService.matchRecipients(
                args.organ,
                args.bloodGroup
            );

        ctx.logger.info(
            'Donor-recipient matching completed',
            {
                organ: args.organ,
                bloodGroup: args.bloodGroup,
                totalMatches: matches.length,
            }
        );

        return {
            organ: args.organ,
            bloodGroup: args.bloodGroup,
            matches,
            totalMatches: matches.length,
            bestMatch: matches[0] ?? null,
            disclaimer:
                'This tool provides a coordination-support shortlist. Final transplant decisions must be made by authorised medical professionals.',
        };
    }

    @Tool({
        name: 'find_matches_for_donor',
        title: 'Find Matches for Registered Donor',
        description:
            'Verify donor consent and availability, then find compatible recipients',
        inputSchema: MatchByDonorSchema,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
        },
    })
    async findMatchesForDonor(
        args: z.infer<typeof MatchByDonorSchema>,
        ctx: ExecutionContext
    ) {
        const result =
            this.lifeLynkService.findMatchesForDonor(
                args.donorId,
                args.organ
            );

        ctx.logger.info(
            'Registered donor matching completed',
            {
                donorId: args.donorId,
                organ: args.organ,
                totalMatches: result.totalMatches,
            }
        );

        return {
            ...result,
            disclaimer:
                'The result is for demonstration and coordination support only.',
        };
    }

    @Tool({
        name: 'get_best_match',
        title: 'Get Best Recipient Match',
        description:
            'Return the highest-ranked ready recipient for an organ and blood group',
        inputSchema: DonorMatchingSchema,
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
        },
    })
    async getBestMatch(
        args: z.infer<typeof DonorMatchingSchema>,
        ctx: ExecutionContext
    ) {
        const result =
            this.lifeLynkService.getBestMatch(
                args.organ,
                args.bloodGroup
            );

        ctx.logger.info('Best match search completed', {
            organ: args.organ,
            bloodGroup: args.bloodGroup,
        });

        return {
            organ: args.organ,
            bloodGroup: args.bloodGroup,
            ...result,
            disclaimer:
                'The result is not a final medical transplant decision.',
        };
    }
}