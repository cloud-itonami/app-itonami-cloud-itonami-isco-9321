import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposePackingAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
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
    isGated: {
      displayName: 'IsGated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastActiveAt: {
      displayName: 'LastActiveAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposedActionCount: {
      displayName: 'ProposedActionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Submit a proposed packing action from the actor to the governor for gating review.
   */
  export interface Params {
    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastActiveAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposedActionCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a proposed packing action from the actor to the governor for gating review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposePackingAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposePackingAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a proposed packing action from the actor to the governor for gating review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGated]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastActiveAt
 * @param {ActionParam.PrimitiveType<"integer">} proposedActionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposePackingAction extends ActionDefinition<proposePackingAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposePackingAction';
    description: 'Submit a proposed packing action from the actor to the governor for gating review.';
    displayName: 'Propose Packing Action';
    modifiedEntities: {
      PackingActor: {
        created: true;
        modified: false;
      };
    };
    parameters: proposePackingAction.ParamsDefinition;
    rid: 'ri.action.propose-packing-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-packing-action';

    signatures: proposePackingAction.Signatures;
  };
  apiName: 'proposePackingAction';
  type: 'action';
  unsanitizedApiName: 'propose-packing-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposePackingAction: proposePackingAction = {
  apiName: 'proposePackingAction',
  type: 'action',
  unsanitizedApiName: 'propose-packing-action',
  osdkMetadata: $osdkMetadata,
};
