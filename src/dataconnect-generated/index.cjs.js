const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'student-advisor',
  location: 'us-central1'
};
exports.connectorConfig = connectorConfig;

const createAptitudeQuizResultRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAptitudeQuizResult', inputVars);
}
createAptitudeQuizResultRef.operationName = 'CreateAptitudeQuizResult';
exports.createAptitudeQuizResultRef = createAptitudeQuizResultRef;

exports.createAptitudeQuizResult = function createAptitudeQuizResult(dcOrVars, vars) {
  return executeMutation(createAptitudeQuizResultRef(dcOrVars, vars));
};

const getCareerPathRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetCareerPath', inputVars);
}
getCareerPathRef.operationName = 'GetCareerPath';
exports.getCareerPathRef = getCareerPathRef;

exports.getCareerPath = function getCareerPath(dcOrVars, vars) {
  return executeQuery(getCareerPathRef(dcOrVars, vars));
};

const updateTimelineEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateTimelineEntry', inputVars);
}
updateTimelineEntryRef.operationName = 'UpdateTimelineEntry';
exports.updateTimelineEntryRef = updateTimelineEntryRef;

exports.updateTimelineEntry = function updateTimelineEntry(dcOrVars, vars) {
  return executeMutation(updateTimelineEntryRef(dcOrVars, vars));
};

const listUsersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListUsers');
}
listUsersRef.operationName = 'ListUsers';
exports.listUsersRef = listUsersRef;

exports.listUsers = function listUsers(dc) {
  return executeQuery(listUsersRef(dc));
};
