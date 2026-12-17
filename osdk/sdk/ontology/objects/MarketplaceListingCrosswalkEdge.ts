import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketplaceListingConceptNode } from './MarketplaceListingConceptNode.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MarketplaceListingCrosswalkEdge {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'conceptNodeId'
    | 'createdAt'
    | 'crosswalkEdgeId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'mappingRelation'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'targetConceptCode'
    | 'targetSchemeCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceConcept: $SingleLinkAccessor<MarketplaceListingConceptNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConceptNodeId'
     */
    readonly conceptNodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrosswalkEdgeId'
     */
    readonly crosswalkEdgeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MappingRelation'
     */
    readonly mappingRelation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetConceptCode'
     */
    readonly targetConceptCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetSchemeCode'
     */
    readonly targetSchemeCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    MarketplaceListingCrosswalkEdge,
    MarketplaceListingCrosswalkEdge.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketplaceListingCrosswalkEdge.Props = keyof MarketplaceListingCrosswalkEdge.Props,
  > = $Osdk.Instance<MarketplaceListingCrosswalkEdge, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketplaceListingCrosswalkEdge.Props = keyof MarketplaceListingCrosswalkEdge.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketplaceListingCrosswalkEdge extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketplaceListingCrosswalkEdge';
  primaryKeyApiName: 'crosswalkEdgeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketplaceListingCrosswalkEdge.ObjectSet;
    props: MarketplaceListingCrosswalkEdge.Props;
    linksType: MarketplaceListingCrosswalkEdge.Links;
    strictProps: MarketplaceListingCrosswalkEdge.StrictProps;
    requiredProps: 'crosswalkEdgeId';
    apiName: 'MarketplaceListingCrosswalkEdge';
    description: 'Deterministic typed crosswalk link connecting MARKETPLACE-LISTING concepts to external registries.';
    displayName: 'MARKETPLACE-LISTING Crosswalk Edge';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      sourceConcept: $ObjectMetadata.Link<MarketplaceListingConceptNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'crosswalkEdgeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConceptNodeId'
       */
      conceptNodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrosswalkEdgeId'
       */
      crosswalkEdgeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MappingRelation'
       */
      mappingRelation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetConceptCode'
       */
      targetConceptCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetSchemeCode'
       */
      targetSchemeCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MarketplaceListingCrosswalkEdge';
    status: 'ACTIVE';
    titleProperty: 'crosswalkEdgeId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketplaceListingCrosswalkEdge = {
  type: 'object',
  apiName: 'MarketplaceListingCrosswalkEdge',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'crosswalkEdgeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketplaceListingCrosswalkEdge',
  },
} satisfies MarketplaceListingCrosswalkEdge & {
  internalDoNotUseMetadata: { rid: string };
} as MarketplaceListingCrosswalkEdge;
