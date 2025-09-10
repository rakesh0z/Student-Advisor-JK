# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetCareerPath*](#getcareerpath)
  - [*ListUsers*](#listusers)
- [**Mutations**](#mutations)
  - [*CreateAptitudeQuizResult*](#createaptitudequizresult)
  - [*UpdateTimelineEntry*](#updatetimelineentry)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetCareerPath
You can execute the `GetCareerPath` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getCareerPath(vars: GetCareerPathVariables): QueryPromise<GetCareerPathData, GetCareerPathVariables>;

interface GetCareerPathRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCareerPathVariables): QueryRef<GetCareerPathData, GetCareerPathVariables>;
}
export const getCareerPathRef: GetCareerPathRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCareerPath(dc: DataConnect, vars: GetCareerPathVariables): QueryPromise<GetCareerPathData, GetCareerPathVariables>;

interface GetCareerPathRef {
  ...
  (dc: DataConnect, vars: GetCareerPathVariables): QueryRef<GetCareerPathData, GetCareerPathVariables>;
}
export const getCareerPathRef: GetCareerPathRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCareerPathRef:
```typescript
const name = getCareerPathRef.operationName;
console.log(name);
```

### Variables
The `GetCareerPath` query requires an argument of type `GetCareerPathVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetCareerPathVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetCareerPath` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCareerPathData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCareerPathData {
  careerPath?: {
    id: UUIDString;
    name: string;
    description?: string | null;
    higherEducationOptions?: string[] | null;
    relatedJobs?: string[] | null;
    relevantExams?: string[] | null;
  } & CareerPath_Key;
}
```
### Using `GetCareerPath`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCareerPath, GetCareerPathVariables } from '@dataconnect/generated';

// The `GetCareerPath` query requires an argument of type `GetCareerPathVariables`:
const getCareerPathVars: GetCareerPathVariables = {
  id: ..., 
};

// Call the `getCareerPath()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCareerPath(getCareerPathVars);
// Variables can be defined inline as well.
const { data } = await getCareerPath({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCareerPath(dataConnect, getCareerPathVars);

console.log(data.careerPath);

// Or, you can use the `Promise` API.
getCareerPath(getCareerPathVars).then((response) => {
  const data = response.data;
  console.log(data.careerPath);
});
```

### Using `GetCareerPath`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCareerPathRef, GetCareerPathVariables } from '@dataconnect/generated';

// The `GetCareerPath` query requires an argument of type `GetCareerPathVariables`:
const getCareerPathVars: GetCareerPathVariables = {
  id: ..., 
};

// Call the `getCareerPathRef()` function to get a reference to the query.
const ref = getCareerPathRef(getCareerPathVars);
// Variables can be defined inline as well.
const ref = getCareerPathRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCareerPathRef(dataConnect, getCareerPathVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.careerPath);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.careerPath);
});
```

## ListUsers
You can execute the `ListUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listUsers(): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUsers(dc: DataConnect): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUsersRef:
```typescript
const name = listUsersRef.operationName;
console.log(name);
```

### Variables
The `ListUsers` query has no variables.
### Return Type
Recall that executing the `ListUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListUsersData {
  users: ({
    id: UUIDString;
    displayName: string;
    email: string;
    photoUrl?: string | null;
    age?: number | null;
    gender: string;
    location: string;
    academicInterests?: string[] | null;
    class: string;
  } & User_Key)[];
}
```
### Using `ListUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUsers } from '@dataconnect/generated';


// Call the `listUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUsers(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
listUsers().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `ListUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUsersRef } from '@dataconnect/generated';


// Call the `listUsersRef()` function to get a reference to the query.
const ref = listUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateAptitudeQuizResult
You can execute the `CreateAptitudeQuizResult` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createAptitudeQuizResult(vars: CreateAptitudeQuizResultVariables): MutationPromise<CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables>;

interface CreateAptitudeQuizResultRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAptitudeQuizResultVariables): MutationRef<CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables>;
}
export const createAptitudeQuizResultRef: CreateAptitudeQuizResultRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAptitudeQuizResult(dc: DataConnect, vars: CreateAptitudeQuizResultVariables): MutationPromise<CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables>;

interface CreateAptitudeQuizResultRef {
  ...
  (dc: DataConnect, vars: CreateAptitudeQuizResultVariables): MutationRef<CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables>;
}
export const createAptitudeQuizResultRef: CreateAptitudeQuizResultRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAptitudeQuizResultRef:
```typescript
const name = createAptitudeQuizResultRef.operationName;
console.log(name);
```

### Variables
The `CreateAptitudeQuizResult` mutation requires an argument of type `CreateAptitudeQuizResultVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAptitudeQuizResultVariables {
  data: {
    id?: UUIDString | null;
    id_expr?: {
    };
      userId?: UUIDString | null;
      userId_expr?: {
      };
        user?: User_Key | null;
        answers?: string | null;
        answers_expr?: {
        };
          createdAt?: TimestampString | null;
          createdAt_expr?: {
          };
            createdAt_time?: {
              now?: {
              };
                at?: TimestampString | null;
                add?: {
                  milliseconds?: number;
                  seconds?: number;
                  minutes?: number;
                  hours?: number;
                  days?: number;
                  weeks?: number;
                  months?: number;
                  years?: number;
                };
                  sub?: {
                    milliseconds?: number;
                    seconds?: number;
                    minutes?: number;
                    hours?: number;
                    days?: number;
                    weeks?: number;
                    months?: number;
                    years?: number;
                  };
                    truncateTo?: Timestamp_Interval | null;
            };
              createdAt_update?: ({
                inc?: {
                  milliseconds?: number;
                  seconds?: number;
                  minutes?: number;
                  hours?: number;
                  days?: number;
                  weeks?: number;
                  months?: number;
                  years?: number;
                };
                  dec?: {
                    milliseconds?: number;
                    seconds?: number;
                    minutes?: number;
                    hours?: number;
                    days?: number;
                    weeks?: number;
                    months?: number;
                    years?: number;
                  };
              })[];
                detailedAnalysis?: string | null;
                detailedAnalysis_expr?: {
                };
                  quizDate?: DateString | null;
                  quizDate_expr?: {
                  };
                    quizDate_date?: {
                      today?: {
                      };
                        on?: DateString | null;
                        add?: {
                          days?: number;
                          weeks?: number;
                          months?: number;
                          years?: number;
                        };
                          sub?: {
                            days?: number;
                            weeks?: number;
                            months?: number;
                            years?: number;
                          };
                            truncateTo?: Date_Interval | null;
                    };
                      quizDate_update?: ({
                        inc?: {
                          days?: number;
                          weeks?: number;
                          months?: number;
                          years?: number;
                        };
                          dec?: {
                            days?: number;
                            weeks?: number;
                            months?: number;
                            years?: number;
                          };
                      })[];
                        recommendedStream?: string | null;
                        recommendedStream_expr?: {
                        };
                          score?: number | null;
                          score_expr?: {
                          };
                            score_update?: ({
                              inc?: number | null;
                              dec?: number | null;
                            })[];
  };
}
```
### Return Type
Recall that executing the `CreateAptitudeQuizResult` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAptitudeQuizResultData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAptitudeQuizResultData {
  aptitudeQuizResult_insert: AptitudeQuizResult_Key;
}
```
### Using `CreateAptitudeQuizResult`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAptitudeQuizResult, CreateAptitudeQuizResultVariables } from '@dataconnect/generated';

// The `CreateAptitudeQuizResult` mutation requires an argument of type `CreateAptitudeQuizResultVariables`:
const createAptitudeQuizResultVars: CreateAptitudeQuizResultVariables = {
  data: ..., 
};

// Call the `createAptitudeQuizResult()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAptitudeQuizResult(createAptitudeQuizResultVars);
// Variables can be defined inline as well.
const { data } = await createAptitudeQuizResult({ data: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAptitudeQuizResult(dataConnect, createAptitudeQuizResultVars);

console.log(data.aptitudeQuizResult_insert);

// Or, you can use the `Promise` API.
createAptitudeQuizResult(createAptitudeQuizResultVars).then((response) => {
  const data = response.data;
  console.log(data.aptitudeQuizResult_insert);
});
```

### Using `CreateAptitudeQuizResult`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAptitudeQuizResultRef, CreateAptitudeQuizResultVariables } from '@dataconnect/generated';

// The `CreateAptitudeQuizResult` mutation requires an argument of type `CreateAptitudeQuizResultVariables`:
const createAptitudeQuizResultVars: CreateAptitudeQuizResultVariables = {
  data: ..., 
};

// Call the `createAptitudeQuizResultRef()` function to get a reference to the mutation.
const ref = createAptitudeQuizResultRef(createAptitudeQuizResultVars);
// Variables can be defined inline as well.
const ref = createAptitudeQuizResultRef({ data: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAptitudeQuizResultRef(dataConnect, createAptitudeQuizResultVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.aptitudeQuizResult_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.aptitudeQuizResult_insert);
});
```

## UpdateTimelineEntry
You can execute the `UpdateTimelineEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTimelineEntry(vars: UpdateTimelineEntryVariables): MutationPromise<UpdateTimelineEntryData, UpdateTimelineEntryVariables>;

interface UpdateTimelineEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTimelineEntryVariables): MutationRef<UpdateTimelineEntryData, UpdateTimelineEntryVariables>;
}
export const updateTimelineEntryRef: UpdateTimelineEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTimelineEntry(dc: DataConnect, vars: UpdateTimelineEntryVariables): MutationPromise<UpdateTimelineEntryData, UpdateTimelineEntryVariables>;

interface UpdateTimelineEntryRef {
  ...
  (dc: DataConnect, vars: UpdateTimelineEntryVariables): MutationRef<UpdateTimelineEntryData, UpdateTimelineEntryVariables>;
}
export const updateTimelineEntryRef: UpdateTimelineEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTimelineEntryRef:
```typescript
const name = updateTimelineEntryRef.operationName;
console.log(name);
```

### Variables
The `UpdateTimelineEntry` mutation requires an argument of type `UpdateTimelineEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTimelineEntryVariables {
  id: UUIDString;
  data: {
    id?: UUIDString | null;
    id_expr?: {
    };
      userId?: UUIDString | null;
      userId_expr?: {
      };
        user?: User_Key | null;
        createdAt?: TimestampString | null;
        createdAt_expr?: {
        };
          createdAt_time?: {
            now?: {
            };
              at?: TimestampString | null;
              add?: {
                milliseconds?: number;
                seconds?: number;
                minutes?: number;
                hours?: number;
                days?: number;
                weeks?: number;
                months?: number;
                years?: number;
              };
                sub?: {
                  milliseconds?: number;
                  seconds?: number;
                  minutes?: number;
                  hours?: number;
                  days?: number;
                  weeks?: number;
                  months?: number;
                  years?: number;
                };
                  truncateTo?: Timestamp_Interval | null;
          };
            createdAt_update?: ({
              inc?: {
                milliseconds?: number;
                seconds?: number;
                minutes?: number;
                hours?: number;
                days?: number;
                weeks?: number;
                months?: number;
                years?: number;
              };
                dec?: {
                  milliseconds?: number;
                  seconds?: number;
                  minutes?: number;
                  hours?: number;
                  days?: number;
                  weeks?: number;
                  months?: number;
                  years?: number;
                };
            })[];
              deadlineDate?: DateString | null;
              deadlineDate_expr?: {
              };
                deadlineDate_date?: {
                  today?: {
                  };
                    on?: DateString | null;
                    add?: {
                      days?: number;
                      weeks?: number;
                      months?: number;
                      years?: number;
                    };
                      sub?: {
                        days?: number;
                        weeks?: number;
                        months?: number;
                        years?: number;
                      };
                        truncateTo?: Date_Interval | null;
                };
                  deadlineDate_update?: ({
                    inc?: {
                      days?: number;
                      weeks?: number;
                      months?: number;
                      years?: number;
                    };
                      dec?: {
                        days?: number;
                        weeks?: number;
                        months?: number;
                        years?: number;
                      };
                  })[];
                    description?: string | null;
                    description_expr?: {
                    };
                      reminderSet?: boolean | null;
                      reminderSet_expr?: {
                      };
                        reminderTime?: TimestampString | null;
                        reminderTime_expr?: {
                        };
                          reminderTime_time?: {
                            now?: {
                            };
                              at?: TimestampString | null;
                              add?: {
                                milliseconds?: number;
                                seconds?: number;
                                minutes?: number;
                                hours?: number;
                                days?: number;
                                weeks?: number;
                                months?: number;
                                years?: number;
                              };
                                sub?: {
                                  milliseconds?: number;
                                  seconds?: number;
                                  minutes?: number;
                                  hours?: number;
                                  days?: number;
                                  weeks?: number;
                                  months?: number;
                                  years?: number;
                                };
                                  truncateTo?: Timestamp_Interval | null;
                          };
                            reminderTime_update?: ({
                              inc?: {
                                milliseconds?: number;
                                seconds?: number;
                                minutes?: number;
                                hours?: number;
                                days?: number;
                                weeks?: number;
                                months?: number;
                                years?: number;
                              };
                                dec?: {
                                  milliseconds?: number;
                                  seconds?: number;
                                  minutes?: number;
                                  hours?: number;
                                  days?: number;
                                  weeks?: number;
                                  months?: number;
                                  years?: number;
                                };
                            })[];
                              title?: string | null;
                              title_expr?: {
                              };
                                type?: string | null;
                                type_expr?: {
                                };
  };
}
```
### Return Type
Recall that executing the `UpdateTimelineEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTimelineEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTimelineEntryData {
  timelineEntry_update?: TimelineEntry_Key | null;
}
```
### Using `UpdateTimelineEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTimelineEntry, UpdateTimelineEntryVariables } from '@dataconnect/generated';

// The `UpdateTimelineEntry` mutation requires an argument of type `UpdateTimelineEntryVariables`:
const updateTimelineEntryVars: UpdateTimelineEntryVariables = {
  id: ..., 
  data: ..., 
};

// Call the `updateTimelineEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTimelineEntry(updateTimelineEntryVars);
// Variables can be defined inline as well.
const { data } = await updateTimelineEntry({ id: ..., data: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTimelineEntry(dataConnect, updateTimelineEntryVars);

console.log(data.timelineEntry_update);

// Or, you can use the `Promise` API.
updateTimelineEntry(updateTimelineEntryVars).then((response) => {
  const data = response.data;
  console.log(data.timelineEntry_update);
});
```

### Using `UpdateTimelineEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTimelineEntryRef, UpdateTimelineEntryVariables } from '@dataconnect/generated';

// The `UpdateTimelineEntry` mutation requires an argument of type `UpdateTimelineEntryVariables`:
const updateTimelineEntryVars: UpdateTimelineEntryVariables = {
  id: ..., 
  data: ..., 
};

// Call the `updateTimelineEntryRef()` function to get a reference to the mutation.
const ref = updateTimelineEntryRef(updateTimelineEntryVars);
// Variables can be defined inline as well.
const ref = updateTimelineEntryRef({ id: ..., data: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTimelineEntryRef(dataConnect, updateTimelineEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.timelineEntry_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.timelineEntry_update);
});
```

