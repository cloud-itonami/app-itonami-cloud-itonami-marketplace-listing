export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-marketplace-listing" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-marketpl-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketplacelistingdiscovery" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiMarketplaceLis" as const;
export const ONTOLOGY_DISPLAY_NAME = "Federated Marketplace Listing & Buyer Surface" as const;
export const ONTOLOGY_SUMMARY = "Ontology for listing admission, publication, suppression, and buyer-facing discovery across the cloud-itonami marketplace fleet." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marketplace-listing-discovery-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ListingRecord": "entityId",
  "ListingGovernorDecision": "entityId",
  "BuyerSurfaceSnapshot": "entityId",
  "SellerProfile": "entityId",
  "ListingConcernFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-listing-copy": {
    "objectType": "ListingRecord",
    "primaryKey": "entityId"
  },
  "admit-listing-decision": {
    "objectType": "ListingGovernorDecision",
    "primaryKey": "entityId"
  },
  "compile-buyer-snapshot": {
    "objectType": "BuyerSurfaceSnapshot",
    "primaryKey": "entityId"
  },
  "raise-listing-concern": {
    "objectType": "ListingConcernFlag",
    "primaryKey": "entityId"
  },
  "publish-snapshot-to-edge": {
    "objectType": "BuyerSurfaceSnapshot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
