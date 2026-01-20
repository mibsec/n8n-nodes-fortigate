"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FortiGateApi = void 0;
class FortiGateApi {
    constructor() {
        this.name = 'fortiGateApi';
        this.displayName = 'FortiGate API';
        this.icon = 'file:fortigate.svg';
        this.documentationUrl = 'https://docs.fortinet.com/document/fortigate/7.0.0/administration-guide/940602/using-apis';
        this.properties = [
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
        this.authenticate = {
            type: 'generic',
            properties: {
                headers: {
                    Authorization: '=Bearer {{$credentials.apiKey}}',
                },
            },
        };
        this.test = {
            request: {
                baseURL: '={{$credentials.hostname.replace(/\\/$/, "")}}:{{$credentials.port}}',
                url: '/api/v2/cmdb/system/status',
                skipSslCertificateValidation: '={{$credentials.skipSslValidation}}',
            },
        };
    }
}
exports.FortiGateApi = FortiGateApi;
//# sourceMappingURL=FortiGateApi.credentials.js.map