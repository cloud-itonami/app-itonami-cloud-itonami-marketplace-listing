import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-marketplace-listing under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objListingRecord = defineObject({
  apiName: "ListingRecord",
  displayName: "Listing Record",
  pluralDisplayName: "Listing Records",
  description: "A single product listing managed by the ListingAdvisor, containing draft copy, category, authenticity state, and pricing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleDraft: str(),
    descriptionDraft: str(),
    categoryCode: str(),
    authenticityScore: dbl(),
    priceYen: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objListingGovernorDecision = defineObject({
  apiName: "ListingGovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An admission decision issued by the ListingGovernor determining whether a listing may be published, suppressed, or flagged.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    rationale: str(),
    ruleSetVersion: str(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuyerSurfaceSnapshot = defineObject({
  apiName: "BuyerSurfaceSnapshot",
  displayName: "Buyer Surface Snapshot",
  pluralDisplayName: "Buyer Surface Snapshots",
  description: "A compiled, admission-cleared snapshot served by the Cloudflare Worker to buyers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotHash: str(),
    listingCount: int(),
    compiledAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSellerProfile = defineObject({
  apiName: "SellerProfile",
  displayName: "Seller Profile",
  pluralDisplayName: "Seller Profiles",
  description: "A registered seller entity whose listings are governed by the ListingGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerName: str(),
    trustTier: str(),
    joinedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objListingConcernFlag = defineObject({
  apiName: "ListingConcernFlag",
  displayName: "Listing Concern Flag",
  pluralDisplayName: "Listing Concern Flags",
  description: "A flagged concern raised against a listing by the governor or an automated check.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: int(),
    raisedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingHasGovernorDecision = defineLink({
  apiName: "listingHasGovernorDecision",
  one: {
    object: objListingRecord,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListingGovernorDecision,
    metadata: {
      apiName: "listingRecord",
      displayName: "listingRecord",
      pluralDisplayName: "listingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkListingBelongsToSeller = defineLink({
  apiName: "listingBelongsToSeller",
  one: {
    object: objListingRecord,
    metadata: {
      apiName: "sellerListings",
      displayName: "sellerListings",
      pluralDisplayName: "sellerListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerProfile,
    metadata: {
      apiName: "listingRecord",
      displayName: "listingRecord",
      pluralDisplayName: "listingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotIncludesListing = defineLink({
  apiName: "snapshotIncludesListing",
  one: {
    object: objBuyerSurfaceSnapshot,
    metadata: {
      apiName: "snapshotListings",
      displayName: "snapshotListings",
      pluralDisplayName: "snapshotListings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListingRecord,
    metadata: {
      apiName: "buyerSurfaceSnapshot",
      displayName: "buyerSurfaceSnapshot",
      pluralDisplayName: "buyerSurfaceSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkListingHasConcernFlag = defineLink({
  apiName: "listingHasConcernFlag",
  one: {
    object: objListingRecord,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListingConcernFlag,
    metadata: {
      apiName: "listingRecord",
      displayName: "listingRecord",
      pluralDisplayName: "listingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDraftListingCopy = defineCreateObjectAction({
  objectType: objListingRecord,
  apiName: "draft-listing-copy",
  displayName: "Draft Listing Copy",
  description: "Invokes the ListingAdvisor to generate or revise title and description drafts for a listing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titleDraft: reqStr(),
    descriptionDraft: reqStr(),
    categoryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdmitListingDecision = defineCreateObjectAction({
  objectType: objListingGovernorDecision,
  apiName: "admit-listing-decision",
  displayName: "Admit Listing Decision",
  description: "Issues a governor decision (publish, suppress, or flag) against a listing based on admission rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    rationale: reqStr(),
    ruleSetVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileBuyerSnapshot = defineCreateObjectAction({
  objectType: objBuyerSurfaceSnapshot,
  apiName: "compile-buyer-snapshot",
  displayName: "Compile Buyer Snapshot",
  description: "Compiles all admission-cleared listings into a new buyer-facing snapshot for edge deployment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotHash: reqStr(),
    listingCount: reqInt(),
    compiledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseListingConcern = defineCreateObjectAction({
  objectType: objListingConcernFlag,
  apiName: "raise-listing-concern",
  displayName: "Raise Listing Concern",
  description: "Flags a listing concern for review by the governor or a human operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqInt(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSnapshotToEdge = defineCreateObjectAction({
  objectType: objBuyerSurfaceSnapshot,
  apiName: "publish-snapshot-to-edge",
  displayName: "Publish Snapshot to Edge",
  description: "Marks a compiled snapshot as published and triggers deployment to the Cloudflare Worker.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotHash: reqStr(),
    listingCount: reqInt(),
    compiledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
