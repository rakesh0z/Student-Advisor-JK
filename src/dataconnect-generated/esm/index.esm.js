import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'student-advisor',
  location: 'us-central1'
};

export const createAptitudeQuizResultRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAptitudeQuizResult', inputVars);
}
createAptitudeQuizResultRef.operationName = 'CreateAptitudeQuizResult';

export function createAptitudeQuizResult(dcOrVars, vars) {
  return executeMutation(createAptitudeQuizResultRef(dcOrVars, vars));
}

export const getCareerPathRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetCareerPath', inputVars);
}
getCareerPathRef.operationName = 'GetCareerPath';

export function getCareerPath(dcOrVars, vars) {
  return executeQuery(getCareerPathRef(dcOrVars, vars));
}

export const updateTimelineEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateTimelineEntry', inputVars);
}
updateTimelineEntryRef.operationName = 'UpdateTimelineEntry';

export function updateTimelineEntry(dcOrVars, vars) {
  return executeMutation(updateTimelineEntryRef(dcOrVars, vars));
}

export const listUsersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListUsers');
}
listUsersRef.operationName = 'ListUsers';

export function listUsers(dc) {
  return executeQuery(listUsersRef(dc));
}

