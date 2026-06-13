import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureVmwarecloudsimpleApi implements ICredentialType {
        name = 'N8nDevAzureVmwarecloudsimpleApi';

        displayName = 'Azure Vmwarecloudsimple API';

        icon: Icon = { light: 'file:../nodes/AzureVmwarecloudsimple/azure-vmwarecloudsimple.png', dark: 'file:../nodes/AzureVmwarecloudsimple/azure-vmwarecloudsimple.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Vmwarecloudsimple API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
