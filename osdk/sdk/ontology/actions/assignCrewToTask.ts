import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taskCategory: {
      displayName: 'TaskCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskTitle: {
      displayName: 'TaskTitle';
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
   * Assigns a crew member to a farm task and updates the task's scheduling state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly priorityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scheduledStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taskCategory: ActionParam.PrimitiveType<'string'>;

    readonly taskTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a crew member to a farm task and updates the task's scheduling state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a crew member to a farm task and updates the task's scheduling state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [priorityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStart]
 * @param {ActionParam.PrimitiveType<"string">} taskCategory
 * @param {ActionParam.PrimitiveType<"string">} taskTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToTask extends ActionDefinition<assignCrewToTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToTask';
    description: "Assigns a crew member to a farm task and updates the task's scheduling state.";
    displayName: 'Assign Crew to Task';
    modifiedEntities: {
      FarmTask: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToTask.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-task';

    signatures: assignCrewToTask.Signatures;
  };
  apiName: 'assignCrewToTask';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToTask: assignCrewToTask = {
  apiName: 'assignCrewToTask',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-task',
  osdkMetadata: $osdkMetadata,
};
