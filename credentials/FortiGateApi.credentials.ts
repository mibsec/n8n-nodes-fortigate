import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class FortiGateApi implements ICredentialType {
	name = 'fortiGateApi';
	displayName = 'FortiGate API';
	icon = 'file:fortigate.svg' as const;
	documentationUrl = 'https://docs.fortinet.com/document/fortigate/7.0.0/administration-guide/940602/using-apis';
	properties: INodeProperties[] = [
		{
			displayName: 'Hostname',
			name: 'hostname',
			type: 'string',
			default: '',
			required: true,
			placeholder: 'e.g. https://192.168.1.1',
			description: 'IP address or Hostname of the FortiGate server. For HTTPS use https://192.168.X.X or just the IP.',
		},
		{
			displayName: 'Port',
			name: 'port',
			type: 'number',
			default: 443,
			required: true,
			description: 'Port number for connecting to FortiGate server. Default is 443.',
		},
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'API Key from FortiGate. Create it in System > Administrators > REST API Admin.',
		},
		{
			displayName: 'VDOM',
			name: 'vdom',
			type: 'string',
			default: 'root',
			description: 'Virtual Domain to use. Default is "root".',
		},
		{
			displayName: 'Ignore SSL Issues',
			name: 'skipSslValidation',
			type: 'boolean',
			default: true,
			description: 'Whether to ignore SSL certificate validation errors',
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

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.hostname.replace(/\\/$/, "")}}:{{$credentials.port}}',
			url: '/api/v2/cmdb/system/status',
			skipSslCertificateValidation: '={{$credentials.skipSslValidation}}',
		},
	};
}
