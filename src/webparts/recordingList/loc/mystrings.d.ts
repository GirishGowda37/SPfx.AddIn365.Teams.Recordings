declare interface IRecordingListWebPartStrings {
  PropertyPaneDescription: string;
  BasicGroupName: string;
  DescriptionFieldLabel: string;
  EnableAdminViewLabel: string;
  
  // Component strings
  LoadingMessage: string;
  ErrorPrefix: string;
  NoRecordingsMessage: string;
  PageTitle: string;
  ViewDownloadButtonText: string;
  RecordingDatePrefix: string;
  CreatedByText: string;

  // Environment messages
  AppLocalEnvironmentSharePoint: string;
  AppLocalEnvironmentTeams: string;
  AppLocalEnvironmentOffice: string;
  AppLocalEnvironmentOutlook: string;
  AppSharePointEnvironment: string;
  AppTeamsTabEnvironment: string;
  AppOfficeEnvironment: string;
  AppOutlookEnvironment: string;
  UnknownEnvironment: string;
}

declare module 'RecordingListWebPartStrings' {
  const strings: IRecordingListWebPartStrings;
  export = strings;
}
