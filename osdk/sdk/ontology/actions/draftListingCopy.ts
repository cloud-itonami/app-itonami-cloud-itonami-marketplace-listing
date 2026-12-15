import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftListingCopy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authenticityScore: {
      displayName: 'AuthenticityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    categoryCode: {
      displayName: 'CategoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    descriptionDraft: {
      displayName: 'DescriptionDraft';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priceYen: {
      displayName: 'PriceYen';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    titleDraft: {
      displayName: 'TitleDraft';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Invokes the ListingAdvisor to generate or revise title and description drafts for a listing.
   */
  export interface Params {
    readonly authenticityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly categoryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly descriptionDraft: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly priceYen?: ActionParam.PrimitiveType<'integer'> | null;

    readonly titleDraft: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the ListingAdvisor to generate or revise title and description drafts for a listing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftListingCopy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftListingCopy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the ListingAdvisor to generate or revise title and description drafts for a listing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [authenticityScore]
 * @param {ActionParam.PrimitiveType<"string">} categoryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} descriptionDraft
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [priceYen]
 * @param {ActionParam.PrimitiveType<"string">} titleDraft
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftListingCopy extends ActionDefinition<draftListingCopy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftListingCopy';
    description: 'Invokes the ListingAdvisor to generate or revise title and description drafts for a listing.';
    displayName: 'Draft Listing Copy';
    modifiedEntities: {
      ListingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: draftListingCopy.ParamsDefinition;
    rid: 'ri.action.draft-listing-copy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-listing-copy';

    signatures: draftListingCopy.Signatures;
  };
  apiName: 'draftListingCopy';
  type: 'action';
  unsanitizedApiName: 'draft-listing-copy';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftListingCopy: draftListingCopy = {
  apiName: 'draftListingCopy',
  type: 'action',
  unsanitizedApiName: 'draft-listing-copy',
  osdkMetadata: $osdkMetadata,
};
