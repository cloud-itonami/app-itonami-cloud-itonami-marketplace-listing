import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileBuyerSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compiledAt: {
      displayName: 'CompiledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listingCount: {
      displayName: 'ListingCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    snapshotHash: {
      displayName: 'SnapshotHash';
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
   * Compiles all admission-cleared listings into a new buyer-facing snapshot for edge deployment.
   */
  export interface Params {
    readonly compiledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listingCount: ActionParam.PrimitiveType<'integer'>;

    readonly snapshotHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compiles all admission-cleared listings into a new buyer-facing snapshot for edge deployment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileBuyerSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileBuyerSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compiles all admission-cleared listings into a new buyer-facing snapshot for edge deployment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} compiledAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"integer">} listingCount
 * @param {ActionParam.PrimitiveType<"string">} snapshotHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileBuyerSnapshot extends ActionDefinition<compileBuyerSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileBuyerSnapshot';
    description: 'Compiles all admission-cleared listings into a new buyer-facing snapshot for edge deployment.';
    displayName: 'Compile Buyer Snapshot';
    modifiedEntities: {
      BuyerSurfaceSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: compileBuyerSnapshot.ParamsDefinition;
    rid: 'ri.action.compile-buyer-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-buyer-snapshot';

    signatures: compileBuyerSnapshot.Signatures;
  };
  apiName: 'compileBuyerSnapshot';
  type: 'action';
  unsanitizedApiName: 'compile-buyer-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileBuyerSnapshot: compileBuyerSnapshot = {
  apiName: 'compileBuyerSnapshot',
  type: 'action',
  unsanitizedApiName: 'compile-buyer-snapshot',
  osdkMetadata: $osdkMetadata,
};
