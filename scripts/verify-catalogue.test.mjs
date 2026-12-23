import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

function fixture(t) {
	const root = mkdtempSync(join(tmpdir(), 'mechanimous-catalogue-test-'));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const content = join(root, 'src/lib/content');
	cpSync(new URL('../src/lib/content/', import.meta.url), content, { recursive: true });
	cpSync(
		new URL('./verify-catalogue.mjs', import.meta.url),
		join(root, 'scripts/verify-catalogue.mjs')
	);
	const read = (name) => JSON.parse(readFileSync(join(content, name), 'utf8'));
	const write = (name, value) => writeFileSync(join(content, name), JSON.stringify(value));
	return {
		content,
		read,
		write,
		run: (...args) => {
			const result = spawnSync(
				process.execPath,
				[join(root, 'scripts/verify-catalogue.mjs'), ...args],
				{
					encoding: 'utf8'
				}
			);
			assert.ifError(result.error);
			return result;
		}
	};
}

const hash = (bytes) => `sha256:${createHash('sha256').update(bytes).digest('hex')}`;

// Approval is synthetic and exists only in a temporary fixture, never in the pinned package.
function approve(copy, status = 'current') {
	const catalogue = copy.read('catalogue.json');
	catalogue.publicationStatus = status;
	copy.write('catalogue.json', catalogue);
	const manifest = copy.read('publication-manifest.json');
	for (const payload of manifest.payload_files) {
		const bytes = readFileSync(join(copy.content, payload.path));
		payload.bytes = bytes.length;
		payload.digest = hash(bytes);
	}
	const digest = hash(
		JSON.stringify(
			manifest.payload_files.map(({ bytes, digest, path }) => ({ bytes, digest, path }))
		)
	);
	for (const item of [manifest, ...manifest.artifacts]) {
		item.publication_status = status;
		item.publication_package_digest = digest;
		item.approved_publication_package_digest = digest;
		item.approved_by = 'Synthetic test reviewer';
		item.approved_at = '2026-09-07T00:00:00Z';
		item.rights_and_provenance.publication_rights_status = 'approved_for_publication';
		item.rights_and_provenance.licence_note = 'Synthetic fixture rights approval only.';
	}
	copy.write('publication-manifest.json', manifest);
}

function fails(result, expected) {
	assert.notEqual(result.status, 0, 'The verifier unexpectedly accepted the fixture');
	assert.match(result.stderr, expected);
}

test('draft remains valid for local checks and builds, but not release', (t) => {
	const copy = fixture(t);
	assert.equal(copy.run().status, 0);
	fails(copy.run('--release'), /Release requires a current approved package/);
});

test('current package with matching approval and rights records passes release preflight', (t) => {
	const copy = fixture(t);
	approve(copy);
	const result = copy.run('--release');
	assert.equal(result.status, 0, result.stderr);
	assert.match(result.stdout, /Catalogue release records verified/);
});

test('superseded package is not releasable even with a matching historical approval', (t) => {
	const copy = fixture(t);
	approve(copy, 'superseded');
	fails(copy.run('--release'), /Release requires a current approved package/);
});

test('release requires rights approval on every artifact', (t) => {
	const copy = fixture(t);
	approve(copy);
	const manifest = copy.read('publication-manifest.json');
	manifest.artifacts.at(-1).rights_and_provenance.publication_rights_status =
		'pending_operator_review';
	copy.write('publication-manifest.json', manifest);
	fails(copy.run('--release'), /Release requires explicit rights approval/);
});

test('release rejects missing approval and incomplete provenance', (t) => {
	const copy = fixture(t);
	approve(copy);
	const manifest = copy.read('publication-manifest.json');
	manifest.approved_by = null;
	copy.write('publication-manifest.json', manifest);
	fails(copy.run('--release'), /AssertionError/);
	manifest.approved_by = 'Synthetic test reviewer';
	manifest.rights_and_provenance.privacy_review = '';
	copy.write('publication-manifest.json', manifest);
	fails(copy.run('--release'), /Release requires recorded rights and provenance/);
});

test('release rejects an approval bound to an older payload digest', (t) => {
	const copy = fixture(t);
	approve(copy);
	const manifest = copy.read('publication-manifest.json');
	manifest.approved_publication_package_digest = `sha256:${'0'.repeat(64)}`;
	copy.write('publication-manifest.json', manifest);
	fails(copy.run('--release'), /AssertionError/);
});

test('payload tampering is rejected by both ordinary verification and release preflight', (t) => {
	const copy = fixture(t);
	approve(copy);
	const catalogue = copy.read('catalogue.json');
	catalogue.cases[0].title = 'Unreviewed replacement copy';
	copy.write('catalogue.json', catalogue);
	for (const args of [[], ['--release']])
		fails(copy.run(...args), /Changed payload: catalogue.json/);
});
