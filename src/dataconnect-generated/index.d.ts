import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AptitudeQuizResult_Key {
  id: UUIDString;
  __typename?: 'AptitudeQuizResult_Key';
}

export interface CareerPathCourseProgram_Key {
  careerPathId: UUIDString;
  courseProgramId: UUIDString;
  __typename?: 'CareerPathCourseProgram_Key';
}

export interface CareerPath_Key {
  id: UUIDString;
  __typename?: 'CareerPath_Key';
}

export interface CourseProgram_Key {
  id: UUIDString;
  __typename?: 'CourseProgram_Key';
}

export interface CreateAptitudeQuizResultData {
  aptitudeQuizResult_insert: AptitudeQuizResult_Key;
}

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

export interface GetCareerPathVariables {
  id: UUIDString;
}

export interface GovernmentCollegeCourseProgram_Key {
  governmentCollegeId: UUIDString;
  courseProgramId: UUIDString;
  __typename?: 'GovernmentCollegeCourseProgram_Key';
}

export interface GovernmentCollege_Key {
  id: UUIDString;
  __typename?: 'GovernmentCollege_Key';
}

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

export interface TimelineEntry_Key {
  id: UUIDString;
  __typename?: 'TimelineEntry_Key';
}

export interface UpdateTimelineEntryData {
  timelineEntry_update?: TimelineEntry_Key | null;
}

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

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateAptitudeQuizResultRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAptitudeQuizResultVariables): MutationRef<CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAptitudeQuizResultVariables): MutationRef<CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables>;
  operationName: string;
}
export const createAptitudeQuizResultRef: CreateAptitudeQuizResultRef;

export function createAptitudeQuizResult(vars: CreateAptitudeQuizResultVariables): MutationPromise<CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables>;
export function createAptitudeQuizResult(dc: DataConnect, vars: CreateAptitudeQuizResultVariables): MutationPromise<CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables>;

interface GetCareerPathRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCareerPathVariables): QueryRef<GetCareerPathData, GetCareerPathVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetCareerPathVariables): QueryRef<GetCareerPathData, GetCareerPathVariables>;
  operationName: string;
}
export const getCareerPathRef: GetCareerPathRef;

export function getCareerPath(vars: GetCareerPathVariables): QueryPromise<GetCareerPathData, GetCareerPathVariables>;
export function getCareerPath(dc: DataConnect, vars: GetCareerPathVariables): QueryPromise<GetCareerPathData, GetCareerPathVariables>;

interface UpdateTimelineEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTimelineEntryVariables): MutationRef<UpdateTimelineEntryData, UpdateTimelineEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTimelineEntryVariables): MutationRef<UpdateTimelineEntryData, UpdateTimelineEntryVariables>;
  operationName: string;
}
export const updateTimelineEntryRef: UpdateTimelineEntryRef;

export function updateTimelineEntry(vars: UpdateTimelineEntryVariables): MutationPromise<UpdateTimelineEntryData, UpdateTimelineEntryVariables>;
export function updateTimelineEntry(dc: DataConnect, vars: UpdateTimelineEntryVariables): MutationPromise<UpdateTimelineEntryData, UpdateTimelineEntryVariables>;

interface ListUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
  operationName: string;
}
export const listUsersRef: ListUsersRef;

export function listUsers(): QueryPromise<ListUsersData, undefined>;
export function listUsers(dc: DataConnect): QueryPromise<ListUsersData, undefined>;

