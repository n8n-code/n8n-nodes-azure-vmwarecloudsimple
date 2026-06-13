import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureVmwarecloudsimple implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Vmwarecloudsimple',
                name: 'N8nDevAzureVmwarecloudsimple',
                icon: { light: 'file:./azure-vmwarecloudsimple.png', dark: 'file:./azure-vmwarecloudsimple.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'New service description.',
                defaults: { name: 'Azure Vmwarecloudsimple' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureVmwarecloudsimpleApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
