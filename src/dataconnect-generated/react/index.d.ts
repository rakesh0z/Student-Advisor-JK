import { CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables, GetCareerPathData, GetCareerPathVariables, UpdateTimelineEntryData, UpdateTimelineEntryVariables, ListUsersData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateAptitudeQuizResult(options?: useDataConnectMutationOptions<CreateAptitudeQuizResultData, FirebaseError, CreateAptitudeQuizResultVariables>): UseDataConnectMutationResult<CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables>;
export function useCreateAptitudeQuizResult(dc: DataConnect, options?: useDataConnectMutationOptions<CreateAptitudeQuizResultData, FirebaseError, CreateAptitudeQuizResultVariables>): UseDataConnectMutationResult<CreateAptitudeQuizResultData, CreateAptitudeQuizResultVariables>;

export function useGetCareerPath(vars: GetCareerPathVariables, options?: useDataConnectQueryOptions<GetCareerPathData>): UseDataConnectQueryResult<GetCareerPathData, GetCareerPathVariables>;
export function useGetCareerPath(dc: DataConnect, vars: GetCareerPathVariables, options?: useDataConnectQueryOptions<GetCareerPathData>): UseDataConnectQueryResult<GetCareerPathData, GetCareerPathVariables>;

export function useUpdateTimelineEntry(options?: useDataConnectMutationOptions<UpdateTimelineEntryData, FirebaseError, UpdateTimelineEntryVariables>): UseDataConnectMutationResult<UpdateTimelineEntryData, UpdateTimelineEntryVariables>;
export function useUpdateTimelineEntry(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateTimelineEntryData, FirebaseError, UpdateTimelineEntryVariables>): UseDataConnectMutationResult<UpdateTimelineEntryData, UpdateTimelineEntryVariables>;

export function useListUsers(options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;
export function useListUsers(dc: DataConnect, options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;
