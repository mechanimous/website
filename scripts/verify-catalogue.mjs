import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const release = process.argv.includes('--release');
assert.deepEqual(
	process.argv.slice(2),
	release ? ['--release'] : [],
	'Usage: verify-catalogue.mjs [--release]'
);
const directory = fileURLToPath(new URL('../src/lib/content/', import.meta.url));
const record = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = (value) => typeof value === 'string' && value.trim().length > 0;
const hash = (bytes) => `sha256:${createHash('sha256').update(bytes).digest('hex')}`;
const canonical = (value) =>
	JSON.stringify(Array.isArray(value) ? value.map(normalise) : normalise(value));
function normalise(value) {
	if (Array.isArray(value)) return value.map(normalise);
	return record(value)
		? Object.fromEntries(
				Object.keys(value)
					.sort()
					.map((key) => [key, normalise(value[key])])
			)
		: value;
}
function bytes(name) {
	assert.equal(basename(name), name, 'Payload files must stay inside the content directory');
	assert(lstatSync(join(directory, name)).isFile(), `Not a regular file: ${name}`);
	const result = readFileSync(join(directory, name));
	assert(
		!/\/home\/|\/Users\/|Documents\/company|source-snapshots\/|BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|sk_live_[A-Za-z0-9]+/.test(
			result.toString()
		),
		`Possible private material in ${name}`
	);
	return result;
}
const read = (name) => JSON.parse(bytes(name).toString());
const manifest = read('publication-manifest.json');
const catalogue = read('catalogue.json');
const evidence = read('evidence.json');
const illustrations = read('illustrations.json');
const assets = read('asset-manifest.json');
const scheme = 'mechanimous.publication-evidence@1';
const classes = new Set([
	'design_source',
	'synthetic_demonstration',
	'internal_evaluation',
	'external_pilot',
	'operational_case'
]);
const digestPattern = /^sha256:[a-f0-9]{64}$/;
assert.equal(manifest.schema_version, 'mechanimous.publication-package@1');
assert.equal(catalogue.schemaVersion, 'mechanimous.catalogue@1');
for (const item of [manifest, evidence, illustrations]) assert.equal(item.evidence_scheme, scheme);
assert.equal(catalogue.publicationRevision, manifest.publication_revision);
assert.equal(catalogue.publicationStatus, manifest.publication_status);
assert.deepEqual(
	manifest.payload_files.map((file) => file.path),
	['asset-manifest.json', 'catalogue.json', 'evidence.json', 'illustrations.json'],
	'The detached manifest must not hash itself'
);
for (const file of manifest.payload_files) {
	const data = bytes(file.path);
	assert.equal(hash(data), file.digest, `Changed payload: ${file.path}`);
	assert.equal(data.length, file.bytes, `Changed payload size: ${file.path}`);
}
assert.equal(hash(canonical(manifest.payload_files)), manifest.publication_package_digest);
assert.equal(hash(bytes('asset-manifest.json')), manifest.asset_manifest_digest);
assert.equal(assets.schema_version, 'mechanimous.asset-manifest@1');
assert.equal(assets.publication_revision, manifest.publication_revision);
assert.deepEqual(assets.assets, [], 'This reviewed package contains no added media assets');
function approvals(item) {
	assert(['draft', 'current', 'superseded'].includes(item.publication_status));
	if (item.publication_status === 'draft') {
		for (const key of ['approved_by', 'approved_at', 'approved_publication_package_digest'])
			assert.equal(item[key], null, `Draft has approval: ${key}`);
	} else {
		assert(
			text(item.approved_by) &&
				text(item.approved_at) &&
				Number.isFinite(Date.parse(item.approved_at))
		);
		assert.equal(item.approved_publication_package_digest, item.publication_package_digest);
	}
	assert(record(item.rights_and_provenance));
	if (release) {
		assert.equal(item.publication_status, 'current', 'Release requires a current approved package');
		const rights = item.rights_and_provenance;
		assert.equal(
			rights.publication_rights_status,
			'approved_for_publication',
			'Release requires explicit rights approval for the package and every artifact'
		);
		assert(
			['text_origin', 'source_kind', 'source_reproduction', 'assets', 'privacy_review'].every(
				(key) => text(rights[key])
			),
			'Release requires recorded rights and provenance'
		);
		assert(
			text(rights.licence) || text(rights.licence_note),
			'Release requires a licence or rights note'
		);
	}
}
approvals(manifest);
function index(items, key) {
	assert(Array.isArray(items) && items.length > 0);
	assert(items.every((item) => record(item) && text(item[key])));
	const result = new Map(items.map((item) => [item[key], item]));
	assert.equal(result.size, items.length, `Duplicate ${key}`);
	return result;
}
const references = index(evidence.references, 'evidence_id');
const examples = index(illustrations.examples, 'evidence_id');
const cases = index(catalogue.cases, 'slug');
const artifacts = index(manifest.artifacts, 'artifact_id');
assert.equal(cases.size, artifacts.size);
for (const reference of references.values()) {
	assert(classes.has(reference.evidence_class) && digestPattern.test(reference.digest));
}
for (const example of examples.values()) {
	assert.equal(example.evidence_class, 'synthetic_demonstration');
	assert.equal(hash(canonical(example)), references.get(example.evidence_id)?.digest);
}
const required = [
	'product',
	'title',
	'audience',
	'problem',
	'outcome',
	'authority',
	'businessContribution',
	'builderContribution'
];
for (const [position, entry] of catalogue.cases.entries()) {
	assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug));
	assert(required.every((key) => text(entry[key])));
	assert.equal(entry.status, 'concept', 'These reviewed stories describe concepts only');
	assert(
		Array.isArray(entry.workflow) && entry.workflow.length === 3 && entry.workflow.every(text)
	);
	assert(
		Array.isArray(entry.limitations) &&
			entry.limitations.length > 0 &&
			entry.limitations.every(text)
	);
	assert(catalogue.categories.includes(entry.category));
	const artifact = artifacts.get(`mechanimous.use-case.${entry.slug}`);
	assert(artifact, `Missing artifact: ${entry.slug}`);
	approvals(artifact);
	for (const key of [
		'publication_revision',
		'publication_status',
		'publication_package_digest',
		'asset_manifest_digest',
		'evidence_scheme',
		'approved_by',
		'approved_at',
		'approved_publication_package_digest'
	])
		assert.equal(artifact[key], manifest[key]);
	assert.equal(artifact.content_status, entry.status);
	assert.equal(artifact.source_product_id, entry.productId);
	assert(digestPattern.test(artifact.source_digest));
	assert.equal(artifact.source_revision, artifact.source_digest);
	assert(
		artifact.evidence_refs.some(
			(ref) => ref.evidence_class === 'design_source' && ref.digest === artifact.source_digest
		)
	);
	assert.equal(entry.canonicalUrl, `https://mechanimous.ai/?view=services&case=${entry.slug}`);
	assert.equal(artifact.canonical_url, entry.canonicalUrl);
	assert(Array.isArray(entry.evidenceRefs) && entry.evidenceRefs.length > 0);
	assert.deepEqual(
		artifact.evidence_refs.map((ref) => ref.evidence_id).sort(),
		[...new Set(entry.evidenceRefs)].sort()
	);
	for (const reference of artifact.evidence_refs) {
		const known = references.get(reference.evidence_id);
		assert(known, `Unknown evidence: ${reference.evidence_id}`);
		assert.equal(reference.digest, known.digest);
		assert.equal(reference.evidence_class, known.evidence_class);
	}
	const example = examples.get(`illustration-${entry.slug}`);
	assert.equal(entry.example.input, example?.input);
	assert.equal(entry.example.output, example?.proposed_output);
	const covered = new Set();
	for (const [claim, refs] of Object.entries(artifact.claim_evidence_map)) {
		const prefix = `catalogue.json#/cases/${position}/`;
		assert(
			claim.startsWith(prefix) &&
				refs.length > 0 &&
				refs.every((id) => entry.evidenceRefs.includes(id))
		);
		for (const field of claim.slice(prefix.length).replace(/[{}]/g, '').split(',')) {
			assert(Object.hasOwn(entry, field), `Unknown claim field: ${field}`);
			covered.add(field);
		}
	}
	assert(
		[...required, 'workflow', 'limitations', 'example'].every((field) => covered.has(field)),
		`Incomplete claim evidence: ${entry.slug}`
	);
}
console.log(
	release
		? `Catalogue release records verified: ${cases.size} concepts, ${references.size} evidence references. Interface, existing media and deployment still require their release review.`
		: `Catalogue verified: ${cases.size} concepts, ${references.size} evidence references; ${manifest.publication_status} package, no publication approval inferred.`
);
