import { describe, expect, it } from '@gjsify/unit';

import { BASE_APP_ID, appIdFor, dirNameFor } from '../../src/app/build-profile.ts';

export default async () => {
    await describe('build profile ids and directory names', async () => {
        await it('the default profile keeps the id and the bauplaner directory', async () => {
            expect(appIdFor('default')).toBe(BASE_APP_ID);
            expect(BASE_APP_ID).toBe('eu.jumplink.Bauplaner');
            expect(dirNameFor('default')).toBe('bauplaner');
        });

        await it('the development profile is <id>.Devel and bauplaner-devel, idempotently', async () => {
            expect(appIdFor('development')).toBe('eu.jumplink.Bauplaner.Devel');
            expect(appIdFor('development', 'eu.jumplink.Bauplaner.Devel')).toBe('eu.jumplink.Bauplaner.Devel');
            expect(dirNameFor('development')).toBe('bauplaner-devel');
        });
    });
};
