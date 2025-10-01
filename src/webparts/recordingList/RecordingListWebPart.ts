import * as React from 'react';
import * as ReactDom from 'react-dom';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import * as strings from 'RecordingListWebPartStrings';
import RecordingList from './components/RecordingList';
import { IRecordingListProps } from './components/IRecordingListProps';

export interface IRecordingListWebPartProps {
  description: string;
}

export default class RecordingListWebPart extends BaseClientSideWebPart<IRecordingListWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IRecordingListProps> = React.createElement(
      RecordingList,
      {
        context: this.context
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
