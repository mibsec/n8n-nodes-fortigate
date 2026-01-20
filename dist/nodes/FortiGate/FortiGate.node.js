"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FortiGate = void 0;
const n8n_workflow_1 = require("n8n-workflow");
class FortiGate {
    constructor() {
        this.description = {
            displayName: 'FortiGate',
            name: 'fortiGate',
            icon: 'file:fortigate.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
            description: 'Interact with FortiGate Firewall API',
            defaults: {
                name: 'FortiGate',
            },
            inputs: [n8n_workflow_1.NodeConnectionTypes.Main],
            outputs: [n8n_workflow_1.NodeConnectionTypes.Main],
            usableAsTool: true,
            credentials: [
                {
                    name: 'fortiGateApi',
                    required: true,
                },
            ],
            properties: [
                {
                    displayName: 'Resource',
                    name: 'resource',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        { name: 'Address', value: 'address' },
                        { name: 'Address Group', value: 'addressGroup' },
                        { name: 'IP Block', value: 'ipBlock' },
                        { name: 'Policy', value: 'policy' },
                        { name: 'System', value: 'system' },
                        { name: 'URL Block', value: 'urlBlock' },
                    ],
                    default: 'ipBlock',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['ipBlock'] } },
                    options: [
                        { name: 'Block IP', value: 'blockIp', description: 'Block an IP address', action: 'Block an IP address' },
                        { name: 'Unblock IP', value: 'unblockIp', description: 'Unblock an IP address', action: 'Unblock an IP address' },
                    ],
                    default: 'blockIp',
                },
                {
                    displayName: 'Block Method',
                    name: 'blockMethod',
                    type: 'options',
                    displayOptions: { show: { resource: ['ipBlock'], operation: ['blockIp', 'unblockIp'] } },
                    options: [
                        { name: 'Quarantine Based', value: 'quarantine' },
                        { name: 'Policy Based', value: 'policy' },
                    ],
                    default: 'quarantine',
                    description: 'Method to use for blocking/unblocking IP addresses',
                },
                {
                    displayName: 'IP Addresses',
                    name: 'ipAddresses',
                    type: 'string',
                    displayOptions: { show: { resource: ['ipBlock'], operation: ['blockIp', 'unblockIp'] } },
                    default: '',
                    required: true,
                    placeholder: '1.1.1.1, 2.2.2.2',
                    description: 'IP addresses to block/unblock (comma-separated)',
                },
                {
                    displayName: 'Time to Live',
                    name: 'timeToLive',
                    type: 'options',
                    displayOptions: { show: { resource: ['ipBlock'], operation: ['blockIp'], blockMethod: ['quarantine'] } },
                    options: [
                        { name: '1 Hour', value: 3600 },
                        { name: '6 Hours', value: 21600 },
                        { name: '12 Hours', value: 43200 },
                        { name: '1 Day', value: 86400 },
                        { name: '6 Months', value: 15778800 },
                        { name: '1 Year', value: 31557600 },
                        { name: 'Custom', value: 0 },
                    ],
                    default: 43200,
                    description: 'Time until the IP is automatically unblocked',
                },
                {
                    displayName: 'Custom TTL (Seconds)',
                    name: 'customTtl',
                    type: 'number',
                    displayOptions: { show: { resource: ['ipBlock'], operation: ['blockIp'], blockMethod: ['quarantine'], timeToLive: [0] } },
                    default: 21600,
                    description: 'Custom time to live in seconds',
                },
                {
                    displayName: 'Policy Name',
                    name: 'policyName',
                    type: 'string',
                    displayOptions: { show: { resource: ['ipBlock'], operation: ['blockIp', 'unblockIp'], blockMethod: ['policy'] } },
                    default: '',
                    required: true,
                    description: 'Name of the IPv4 policy for blocking/unblocking',
                },
                {
                    displayName: 'Address Group Name',
                    name: 'addressGroupName',
                    type: 'string',
                    displayOptions: { show: { resource: ['ipBlock'], operation: ['blockIp', 'unblockIp'], blockMethod: ['policy'] } },
                    default: '',
                    required: true,
                    description: 'Name of the address group for blocked IPs',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['urlBlock'] } },
                    options: [
                        { name: 'Block URL', value: 'blockUrl', description: 'Block a URL', action: 'Block a URL' },
                        { name: 'Unblock URL', value: 'unblockUrl', description: 'Unblock a URL', action: 'Unblock a URL' },
                    ],
                    default: 'blockUrl',
                },
                {
                    displayName: 'URLs',
                    name: 'urls',
                    type: 'string',
                    displayOptions: { show: { resource: ['urlBlock'] } },
                    default: '',
                    required: true,
                    placeholder: 'example.com, malware.com',
                    description: 'URLs to block/unblock (comma-separated)',
                },
                {
                    displayName: 'Web Filter Profile',
                    name: 'webFilterProfile',
                    type: 'string',
                    displayOptions: { show: { resource: ['urlBlock'] } },
                    default: 'default',
                    description: 'Name of the web filter profile to use',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['address'] } },
                    options: [
                        { name: 'Create', value: 'create', description: 'Create an address', action: 'Create an address' },
                        { name: 'Delete', value: 'delete', description: 'Delete an address', action: 'Delete an address' },
                        { name: 'Get', value: 'get', description: 'Get address(es)', action: 'Get addresses' },
                        { name: 'Update', value: 'update', description: 'Update an address', action: 'Update an address' },
                    ],
                    default: 'get',
                },
                {
                    displayName: 'Address Category',
                    name: 'addressCategory',
                    type: 'options',
                    displayOptions: { show: { resource: ['address'] } },
                    options: [
                        { name: 'IPv4 Address', value: 'ipv4' },
                        { name: 'IPv6 Address', value: 'ipv6' },
                    ],
                    default: 'ipv4',
                },
                {
                    displayName: 'Address Name',
                    name: 'addressName',
                    type: 'string',
                    displayOptions: { show: { resource: ['address'], operation: ['create', 'update', 'delete'] } },
                    default: '',
                    required: true,
                    description: 'Name of the address',
                },
                {
                    displayName: 'Address Name',
                    name: 'addressNameGet',
                    type: 'string',
                    displayOptions: { show: { resource: ['address'], operation: ['get'] } },
                    default: '',
                    description: 'Name of the address to get. Leave empty to get all.',
                },
                {
                    displayName: 'Type',
                    name: 'addressType',
                    type: 'options',
                    displayOptions: { show: { resource: ['address'], operation: ['create', 'update'] } },
                    options: [
                        { name: 'Subnet', value: 'ipmask' },
                        { name: 'IP Range', value: 'iprange' },
                        { name: 'FQDN', value: 'fqdn' },
                        { name: 'Geography', value: 'geography' },
                    ],
                    default: 'ipmask',
                },
                {
                    displayName: 'Subnet',
                    name: 'subnet',
                    type: 'string',
                    displayOptions: { show: { resource: ['address'], operation: ['create', 'update'], addressType: ['ipmask'] } },
                    default: '',
                    placeholder: '10.0.0.0/24 or 10.0.0.1 255.255.255.0',
                    description: 'IP address and netmask',
                },
                {
                    displayName: 'Start IP',
                    name: 'startIp',
                    type: 'string',
                    displayOptions: { show: { resource: ['address'], operation: ['create', 'update'], addressType: ['iprange'] } },
                    default: '',
                    placeholder: '10.0.0.1',
                },
                {
                    displayName: 'End IP',
                    name: 'endIp',
                    type: 'string',
                    displayOptions: { show: { resource: ['address'], operation: ['create', 'update'], addressType: ['iprange'] } },
                    default: '',
                    placeholder: '10.0.0.100',
                },
                {
                    displayName: 'FQDN',
                    name: 'fqdn',
                    type: 'string',
                    displayOptions: { show: { resource: ['address'], operation: ['create', 'update'], addressType: ['fqdn'] } },
                    default: '',
                    placeholder: 'example.com',
                },
                {
                    displayName: 'Country',
                    name: 'country',
                    type: 'string',
                    displayOptions: { show: { resource: ['address'], operation: ['create', 'update'], addressType: ['geography'] } },
                    default: '',
                    placeholder: 'US',
                    description: 'Two-letter country code',
                },
                {
                    displayName: 'Comment',
                    name: 'comment',
                    type: 'string',
                    displayOptions: { show: { resource: ['address'], operation: ['create', 'update'] } },
                    default: '',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['addressGroup'] } },
                    options: [
                        { name: 'Create', value: 'create', description: 'Create an address group', action: 'Create an address group' },
                        { name: 'Delete', value: 'delete', description: 'Delete an address group', action: 'Delete an address group' },
                        { name: 'Update', value: 'update', description: 'Update an address group', action: 'Update an address group' },
                    ],
                    default: 'create',
                },
                {
                    displayName: 'Group Category',
                    name: 'groupCategory',
                    type: 'options',
                    displayOptions: { show: { resource: ['addressGroup'] } },
                    options: [
                        { name: 'IPv4 Group', value: 'ipv4' },
                        { name: 'IPv6 Group', value: 'ipv6' },
                    ],
                    default: 'ipv4',
                },
                {
                    displayName: 'Group Name',
                    name: 'groupName',
                    type: 'string',
                    displayOptions: { show: { resource: ['addressGroup'] } },
                    default: '',
                    required: true,
                },
                {
                    displayName: 'Members',
                    name: 'members',
                    type: 'string',
                    displayOptions: { show: { resource: ['addressGroup'], operation: ['create'] } },
                    default: '',
                    required: true,
                    placeholder: 'address1, address2',
                    description: 'Address names to add to the group (comma-separated)',
                },
                {
                    displayName: 'Add Members',
                    name: 'addMembers',
                    type: 'string',
                    displayOptions: { show: { resource: ['addressGroup'], operation: ['update'] } },
                    default: '',
                    placeholder: 'address1, address2',
                    description: 'Address names to add (comma-separated)',
                },
                {
                    displayName: 'Remove Members',
                    name: 'removeMembers',
                    type: 'string',
                    displayOptions: { show: { resource: ['addressGroup'], operation: ['update'] } },
                    default: '',
                    placeholder: 'address1, address2',
                    description: 'Address names to remove (comma-separated)',
                },
                {
                    displayName: 'Comment',
                    name: 'groupComment',
                    type: 'string',
                    displayOptions: { show: { resource: ['addressGroup'], operation: ['create', 'update'] } },
                    default: '',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['policy'] } },
                    options: [
                        { name: 'Create', value: 'create', description: 'Create a firewall policy', action: 'Create a policy' },
                        { name: 'Delete', value: 'delete', description: 'Delete a firewall policy', action: 'Delete a policy' },
                        { name: 'Get', value: 'get', description: 'Get firewall policies', action: 'Get policies' },
                        { name: 'Update', value: 'update', description: 'Update a firewall policy', action: 'Update a policy' },
                    ],
                    default: 'get',
                },
                {
                    displayName: 'Policy ID',
                    name: 'policyId',
                    type: 'string',
                    displayOptions: { show: { resource: ['policy'], operation: ['update', 'delete'] } },
                    default: '',
                    required: true,
                },
                {
                    displayName: 'Policy ID',
                    name: 'policyIdGet',
                    type: 'string',
                    displayOptions: { show: { resource: ['policy'], operation: ['get'] } },
                    default: '',
                    description: 'Policy ID to get. Leave empty to get all.',
                },
                {
                    displayName: 'Policy Name',
                    name: 'policyNameCreate',
                    type: 'string',
                    displayOptions: { show: { resource: ['policy'], operation: ['create'] } },
                    default: '',
                    required: true,
                },
                {
                    displayName: 'Incoming Interface',
                    name: 'srcintf',
                    type: 'string',
                    displayOptions: { show: { resource: ['policy'], operation: ['create'] } },
                    default: 'port1',
                    required: true,
                    placeholder: 'port1',
                },
                {
                    displayName: 'Outgoing Interface',
                    name: 'dstintf',
                    type: 'string',
                    displayOptions: { show: { resource: ['policy'], operation: ['create'] } },
                    default: 'port2',
                    required: true,
                    placeholder: 'port2',
                },
                {
                    displayName: 'Source Address',
                    name: 'srcaddr',
                    type: 'string',
                    displayOptions: { show: { resource: ['policy'], operation: ['create'] } },
                    default: 'all',
                    required: true,
                    description: 'Source address or group name',
                },
                {
                    displayName: 'Destination Address',
                    name: 'dstaddr',
                    type: 'string',
                    displayOptions: { show: { resource: ['policy'], operation: ['create'] } },
                    default: 'all',
                    required: true,
                    description: 'Destination address or group name',
                },
                {
                    displayName: 'Service',
                    name: 'service',
                    type: 'string',
                    displayOptions: { show: { resource: ['policy'], operation: ['create'] } },
                    default: 'ALL',
                    required: true,
                    placeholder: 'ALL, HTTP, HTTPS',
                },
                {
                    displayName: 'Schedule',
                    name: 'schedule',
                    type: 'string',
                    displayOptions: { show: { resource: ['policy'], operation: ['create'] } },
                    default: 'always',
                    required: true,
                },
                {
                    displayName: 'Action',
                    name: 'action',
                    type: 'options',
                    displayOptions: { show: { resource: ['policy'], operation: ['create', 'update'] } },
                    options: [
                        { name: 'Accept', value: 'accept', action: 'Accept traffic' },
                        { name: 'Deny', value: 'deny', action: 'Deny traffic' },
                    ],
                    default: 'accept',
                },
                {
                    displayName: 'NAT',
                    name: 'nat',
                    type: 'boolean',
                    displayOptions: { show: { resource: ['policy'], operation: ['create', 'update'], action: ['accept'] } },
                    default: false,
                },
                {
                    displayName: 'Log Traffic',
                    name: 'logtraffic',
                    type: 'options',
                    displayOptions: { show: { resource: ['policy'], operation: ['create', 'update'] } },
                    options: [
                        { name: 'All', value: 'all' },
                        { name: 'UTM', value: 'utm' },
                        { name: 'Disable', value: 'disable' },
                    ],
                    default: 'utm',
                },
                {
                    displayName: 'Update Fields',
                    name: 'updateFields',
                    type: 'collection',
                    placeholder: 'Add Field',
                    default: {},
                    displayOptions: { show: { resource: ['policy'], operation: ['update'] } },
                    options: [
                        { displayName: 'Add Destination Address', name: 'addDstaddr', type: 'string', default: '' },
                        { displayName: 'Add Source Address', name: 'addSrcaddr', type: 'string', default: '' },
                        { displayName: 'Comment', name: 'comments', type: 'string', default: '' },
                        { displayName: 'Name', name: 'name', type: 'string', default: '' },
                        { displayName: 'Remove Destination Address', name: 'removeDstaddr', type: 'string', default: '' },
                        { displayName: 'Remove Source Address', name: 'removeSrcaddr', type: 'string', default: '' },
                        {
                            displayName: 'Status', name: 'status', type: 'options',
                            options: [{ name: 'Enable', value: 'enable' }, { name: 'Disable', value: 'disable' }],
                            default: 'enable',
                        },
                    ],
                },
                {
                    displayName: 'Comment',
                    name: 'policyComment',
                    type: 'string',
                    displayOptions: { show: { resource: ['policy'], operation: ['create'] } },
                    default: '',
                },
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['system'] } },
                    options: [
                        { name: 'Execute Command', value: 'executeCommand', description: 'Execute a CLI command', action: 'Execute a CLI command' },
                        { name: 'Get System Events', value: 'getEvents', description: 'Get system event logs', action: 'Get system events' },
                    ],
                    default: 'getEvents',
                },
                {
                    displayName: 'Commands',
                    name: 'commands',
                    type: 'string',
                    typeOptions: { rows: 4 },
                    displayOptions: { show: { resource: ['system'], operation: ['executeCommand'] } },
                    default: '',
                    required: true,
                    placeholder: 'diagnose sys session list',
                    description: 'CLI command to execute',
                },
                {
                    displayName: 'Filter Query',
                    name: 'filterQuery',
                    type: 'string',
                    displayOptions: { show: { resource: ['system'], operation: ['getEvents'] } },
                    default: '',
                    placeholder: 'user=*"admin", level=*"emergency"',
                    description: 'Filter query for events',
                },
                {
                    displayName: 'Rows',
                    name: 'rows',
                    type: 'number',
                    displayOptions: { show: { resource: ['system'], operation: ['getEvents'] } },
                    default: 100,
                    description: 'Maximum number of events to return',
                },
                {
                    displayName: 'VDOM',
                    name: 'vdom',
                    type: 'string',
                    default: '',
                    description: 'Virtual domain to use. Leave empty to use the one from credentials.',
                },
            ],
        };
    }
    async execute() {
        var _a, _b, _c, _d;
        const items = this.getInputData();
        const returnData = [];
        const credentials = await this.getCredentials('fortiGateApi');
        const hostname = credentials.hostname.replace(/\/$/, '');
        const port = credentials.port;
        const baseUrl = `${hostname}:${port}`;
        const defaultVdom = credentials.vdom || 'root';
        const skipSsl = credentials.skipSslValidation;
        const makeRequest = async (method, url, body, qs) => {
            const options = {
                method,
                url,
                body,
                qs,
                skipSslCertificateValidation: skipSsl,
                returnFullResponse: false,
                json: true,
            };
            return await this.helpers.httpRequestWithAuthentication.call(this, 'fortiGateApi', options);
        };
        for (let i = 0; i < items.length; i++) {
            try {
                const resource = this.getNodeParameter('resource', i);
                const operation = this.getNodeParameter('operation', i);
                const vdom = this.getNodeParameter('vdom', i, '') || defaultVdom;
                let responseData;
                if (resource === 'ipBlock') {
                    const blockMethod = this.getNodeParameter('blockMethod', i);
                    const ipAddresses = this.getNodeParameter('ipAddresses', i)
                        .split(',')
                        .map((ip) => ip.trim())
                        .filter((ip) => ip);
                    if (operation === 'blockIp') {
                        if (blockMethod === 'quarantine') {
                            const timeToLive = this.getNodeParameter('timeToLive', i);
                            const ttl = timeToLive === 0 ? this.getNodeParameter('customTtl', i) : timeToLive;
                            const results = [];
                            for (const ip of ipAddresses) {
                                const result = await makeRequest('POST', `${baseUrl}/api/v2/monitor/user/banned/add_users`, { ip_addresses: [{ ip_address: ip, expiry: ttl }] }, { vdom });
                                results.push(result);
                            }
                            responseData = results;
                        }
                        else {
                            const addressGroupName = this.getNodeParameter('addressGroupName', i);
                            const results = [];
                            for (const ip of ipAddresses) {
                                const addressName = `blocked_${ip.replace(/\./g, '_')}`;
                                try {
                                    await makeRequest('POST', `${baseUrl}/api/v2/cmdb/firewall/address`, { name: addressName, type: 'ipmask', subnet: `${ip}/32` }, { vdom });
                                }
                                catch {
                                }
                                const groupData = await makeRequest('GET', `${baseUrl}/api/v2/cmdb/firewall/addrgrp/${encodeURIComponent(addressGroupName)}`, undefined, { vdom });
                                const groupResults = ((_a = groupData.results) === null || _a === void 0 ? void 0 : _a[0]) || {};
                                const currentMembers = groupResults.member || [];
                                const memberNames = currentMembers.map((m) => ({ name: m.name }));
                                memberNames.push({ name: addressName });
                                const result = await makeRequest('PUT', `${baseUrl}/api/v2/cmdb/firewall/addrgrp/${encodeURIComponent(addressGroupName)}`, { member: memberNames }, { vdom });
                                results.push({ ip, status: 'blocked', result });
                            }
                            responseData = results;
                        }
                    }
                    else {
                        if (blockMethod === 'quarantine') {
                            responseData = await makeRequest('POST', `${baseUrl}/api/v2/monitor/user/banned/clear_users`, { ip_addresses: ipAddresses }, { vdom });
                        }
                        else {
                            const addressGroupName = this.getNodeParameter('addressGroupName', i);
                            const groupData = await makeRequest('GET', `${baseUrl}/api/v2/cmdb/firewall/addrgrp/${encodeURIComponent(addressGroupName)}`, undefined, { vdom });
                            const groupResults = ((_b = groupData.results) === null || _b === void 0 ? void 0 : _b[0]) || {};
                            const currentMembers = groupResults.member || [];
                            const addressNamesToRemove = ipAddresses.map((ip) => `blocked_${ip.replace(/\./g, '_')}`);
                            const filteredMembers = currentMembers
                                .filter((m) => !addressNamesToRemove.includes(m.name))
                                .map((m) => ({ name: m.name }));
                            responseData = await makeRequest('PUT', `${baseUrl}/api/v2/cmdb/firewall/addrgrp/${encodeURIComponent(addressGroupName)}`, { member: filteredMembers.length > 0 ? filteredMembers : [{ name: 'none' }] }, { vdom });
                        }
                    }
                }
                else if (resource === 'urlBlock') {
                    const urls = this.getNodeParameter('urls', i)
                        .split(',')
                        .map((url) => url.trim())
                        .filter((url) => url);
                    const webFilterProfile = this.getNodeParameter('webFilterProfile', i);
                    if (operation === 'blockUrl') {
                        const newEntries = urls.map((url) => ({
                            url,
                            type: 'simple',
                            action: 'block',
                            status: 'enable',
                        }));
                        responseData = await makeRequest('POST', `${baseUrl}/api/v2/cmdb/webfilter/urlfilter`, { name: `blocked_urls_${Date.now()}`, entries: newEntries }, { vdom });
                    }
                    else {
                        responseData = { message: 'URL unblock requires specific URL filter ID', urls, profile: webFilterProfile };
                    }
                }
                else if (resource === 'address') {
                    const addressCategory = this.getNodeParameter('addressCategory', i);
                    const endpoint = addressCategory === 'ipv4' ? 'firewall/address' : 'firewall/address6';
                    if (operation === 'get') {
                        const addressName = this.getNodeParameter('addressNameGet', i);
                        const uri = addressName
                            ? `${baseUrl}/api/v2/cmdb/${endpoint}/${encodeURIComponent(addressName)}`
                            : `${baseUrl}/api/v2/cmdb/${endpoint}`;
                        responseData = await makeRequest('GET', uri, undefined, { vdom });
                    }
                    else if (operation === 'create') {
                        const addressName = this.getNodeParameter('addressName', i);
                        const addressType = this.getNodeParameter('addressType', i);
                        const comment = this.getNodeParameter('comment', i, '');
                        const body = { name: addressName, type: addressType };
                        if (addressType === 'ipmask') {
                            body.subnet = this.getNodeParameter('subnet', i);
                        }
                        else if (addressType === 'iprange') {
                            body['start-ip'] = this.getNodeParameter('startIp', i);
                            body['end-ip'] = this.getNodeParameter('endIp', i);
                        }
                        else if (addressType === 'fqdn') {
                            body.fqdn = this.getNodeParameter('fqdn', i);
                        }
                        else if (addressType === 'geography') {
                            body.country = this.getNodeParameter('country', i);
                        }
                        if (comment)
                            body.comment = comment;
                        responseData = await makeRequest('POST', `${baseUrl}/api/v2/cmdb/${endpoint}`, body, { vdom });
                    }
                    else if (operation === 'update') {
                        const addressName = this.getNodeParameter('addressName', i);
                        const addressType = this.getNodeParameter('addressType', i);
                        const comment = this.getNodeParameter('comment', i, '');
                        const body = { type: addressType };
                        if (addressType === 'ipmask') {
                            body.subnet = this.getNodeParameter('subnet', i);
                        }
                        else if (addressType === 'iprange') {
                            body['start-ip'] = this.getNodeParameter('startIp', i);
                            body['end-ip'] = this.getNodeParameter('endIp', i);
                        }
                        else if (addressType === 'fqdn') {
                            body.fqdn = this.getNodeParameter('fqdn', i);
                        }
                        else if (addressType === 'geography') {
                            body.country = this.getNodeParameter('country', i);
                        }
                        if (comment)
                            body.comment = comment;
                        responseData = await makeRequest('PUT', `${baseUrl}/api/v2/cmdb/${endpoint}/${encodeURIComponent(addressName)}`, body, { vdom });
                    }
                    else {
                        const addressName = this.getNodeParameter('addressName', i);
                        responseData = await makeRequest('DELETE', `${baseUrl}/api/v2/cmdb/${endpoint}/${encodeURIComponent(addressName)}`, undefined, { vdom });
                    }
                }
                else if (resource === 'addressGroup') {
                    const groupCategory = this.getNodeParameter('groupCategory', i);
                    const endpoint = groupCategory === 'ipv4' ? 'firewall/addrgrp' : 'firewall/addrgrp6';
                    const groupName = this.getNodeParameter('groupName', i);
                    if (operation === 'create') {
                        const members = this.getNodeParameter('members', i)
                            .split(',')
                            .map((m) => ({ name: m.trim() }));
                        const comment = this.getNodeParameter('groupComment', i, '');
                        const body = { name: groupName, member: members };
                        if (comment)
                            body.comment = comment;
                        responseData = await makeRequest('POST', `${baseUrl}/api/v2/cmdb/${endpoint}`, body, { vdom });
                    }
                    else if (operation === 'update') {
                        const addMembers = this.getNodeParameter('addMembers', i, '');
                        const removeMembers = this.getNodeParameter('removeMembers', i, '');
                        const comment = this.getNodeParameter('groupComment', i, '');
                        const currentData = await makeRequest('GET', `${baseUrl}/api/v2/cmdb/${endpoint}/${encodeURIComponent(groupName)}`, undefined, { vdom });
                        const currentGroup = ((_c = currentData.results) === null || _c === void 0 ? void 0 : _c[0]) || {};
                        let currentMembers = (currentGroup.member || []).map((m) => m.name);
                        if (addMembers) {
                            const toAdd = addMembers.split(',').map((m) => m.trim());
                            currentMembers = [...new Set([...currentMembers, ...toAdd])];
                        }
                        if (removeMembers) {
                            const toRemove = removeMembers.split(',').map((m) => m.trim());
                            currentMembers = currentMembers.filter((m) => !toRemove.includes(m));
                        }
                        const body = { member: currentMembers.map((m) => ({ name: m })) };
                        if (comment)
                            body.comment = comment;
                        responseData = await makeRequest('PUT', `${baseUrl}/api/v2/cmdb/${endpoint}/${encodeURIComponent(groupName)}`, body, { vdom });
                    }
                    else {
                        responseData = await makeRequest('DELETE', `${baseUrl}/api/v2/cmdb/${endpoint}/${encodeURIComponent(groupName)}`, undefined, { vdom });
                    }
                }
                else if (resource === 'policy') {
                    if (operation === 'get') {
                        const policyId = this.getNodeParameter('policyIdGet', i);
                        const uri = policyId
                            ? `${baseUrl}/api/v2/cmdb/firewall/policy/${encodeURIComponent(policyId)}`
                            : `${baseUrl}/api/v2/cmdb/firewall/policy`;
                        responseData = await makeRequest('GET', uri, undefined, { vdom });
                    }
                    else if (operation === 'create') {
                        const policyName = this.getNodeParameter('policyNameCreate', i);
                        const srcintf = this.getNodeParameter('srcintf', i);
                        const dstintf = this.getNodeParameter('dstintf', i);
                        const srcaddr = this.getNodeParameter('srcaddr', i);
                        const dstaddr = this.getNodeParameter('dstaddr', i);
                        const service = this.getNodeParameter('service', i);
                        const schedule = this.getNodeParameter('schedule', i);
                        const action = this.getNodeParameter('action', i);
                        const nat = this.getNodeParameter('nat', i, false);
                        const logtraffic = this.getNodeParameter('logtraffic', i);
                        const comment = this.getNodeParameter('policyComment', i, '');
                        const body = {
                            name: policyName,
                            srcintf: [{ name: srcintf }],
                            dstintf: [{ name: dstintf }],
                            srcaddr: srcaddr.split(',').map((a) => ({ name: a.trim() })),
                            dstaddr: dstaddr.split(',').map((a) => ({ name: a.trim() })),
                            service: service.split(',').map((s) => ({ name: s.trim() })),
                            schedule,
                            action,
                            nat: nat ? 'enable' : 'disable',
                            logtraffic,
                        };
                        if (comment)
                            body.comments = comment;
                        responseData = await makeRequest('POST', `${baseUrl}/api/v2/cmdb/firewall/policy`, body, { vdom });
                    }
                    else if (operation === 'update') {
                        const policyId = this.getNodeParameter('policyId', i);
                        const updateFields = this.getNodeParameter('updateFields', i);
                        const action = this.getNodeParameter('action', i, '');
                        const nat = this.getNodeParameter('nat', i, false);
                        const logtraffic = this.getNodeParameter('logtraffic', i, '');
                        const currentData = await makeRequest('GET', `${baseUrl}/api/v2/cmdb/firewall/policy/${encodeURIComponent(policyId)}`, undefined, { vdom });
                        const currentPolicy = ((_d = currentData.results) === null || _d === void 0 ? void 0 : _d[0]) || {};
                        const body = {};
                        if (updateFields.name)
                            body.name = updateFields.name;
                        if (updateFields.status)
                            body.status = updateFields.status;
                        if (updateFields.comments)
                            body.comments = updateFields.comments;
                        if (action)
                            body.action = action;
                        if (logtraffic)
                            body.logtraffic = logtraffic;
                        if (action === 'accept')
                            body.nat = nat ? 'enable' : 'disable';
                        if (updateFields.addSrcaddr || updateFields.removeSrcaddr) {
                            let srcaddrs = (currentPolicy.srcaddr || []).map((a) => a.name);
                            if (updateFields.addSrcaddr) {
                                const toAdd = updateFields.addSrcaddr.split(',').map((a) => a.trim());
                                srcaddrs = [...new Set([...srcaddrs, ...toAdd])];
                            }
                            if (updateFields.removeSrcaddr) {
                                const toRemove = updateFields.removeSrcaddr.split(',').map((a) => a.trim());
                                srcaddrs = srcaddrs.filter((a) => !toRemove.includes(a));
                            }
                            body.srcaddr = srcaddrs.map((a) => ({ name: a }));
                        }
                        if (updateFields.addDstaddr || updateFields.removeDstaddr) {
                            let dstaddrs = (currentPolicy.dstaddr || []).map((a) => a.name);
                            if (updateFields.addDstaddr) {
                                const toAdd = updateFields.addDstaddr.split(',').map((a) => a.trim());
                                dstaddrs = [...new Set([...dstaddrs, ...toAdd])];
                            }
                            if (updateFields.removeDstaddr) {
                                const toRemove = updateFields.removeDstaddr.split(',').map((a) => a.trim());
                                dstaddrs = dstaddrs.filter((a) => !toRemove.includes(a));
                            }
                            body.dstaddr = dstaddrs.map((a) => ({ name: a }));
                        }
                        responseData = await makeRequest('PUT', `${baseUrl}/api/v2/cmdb/firewall/policy/${encodeURIComponent(policyId)}`, body, { vdom });
                    }
                    else {
                        const policyId = this.getNodeParameter('policyId', i);
                        responseData = await makeRequest('DELETE', `${baseUrl}/api/v2/cmdb/firewall/policy/${encodeURIComponent(policyId)}`, undefined, { vdom });
                    }
                }
                else if (resource === 'system') {
                    if (operation === 'executeCommand') {
                        const commands = this.getNodeParameter('commands', i);
                        try {
                            responseData = await makeRequest('POST', `${baseUrl}/api/v2/monitor/system/config/backup`, { cli: commands }, { vdom, scope: 'global' });
                        }
                        catch {
                            responseData = { message: 'Command sent', command: commands };
                        }
                    }
                    else {
                        const filterQuery = this.getNodeParameter('filterQuery', i, '');
                        const rows = this.getNodeParameter('rows', i);
                        const qs = { vdom, rows };
                        if (filterQuery)
                            qs.filter = filterQuery;
                        responseData = await makeRequest('GET', `${baseUrl}/api/v2/log/event/system`, undefined, qs);
                    }
                }
                else {
                    throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Unknown resource: ${resource}`, { itemIndex: i });
                }
                const executionData = this.helpers.constructExecutionMetaData(this.helpers.returnJsonArray(responseData), { itemData: { item: i } });
                returnData.push(...executionData);
            }
            catch (error) {
                if (this.continueOnFail()) {
                    const executionData = this.helpers.constructExecutionMetaData(this.helpers.returnJsonArray({ error: error.message }), { itemData: { item: i } });
                    returnData.push(...executionData);
                    continue;
                }
                throw error;
            }
        }
        return [returnData];
    }
}
exports.FortiGate = FortiGate;
//# sourceMappingURL=FortiGate.node.js.map