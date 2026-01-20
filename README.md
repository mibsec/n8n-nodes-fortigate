# @mibsec/n8n-nodes-fortigate

This is an n8n community node. It lets you use FortiGate firewalls in your n8n workflows.

[Installation](#installation) |
[Operations](#operations) |
[Credentials](#credentials) |
[Compatibility](#compatibility) |
[Resources](#resources) |
[Version history](#version-history) |
[Disclaimer](#disclaimer)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Operations

### IP Block

Manage IP address blocking on your FortiGate firewall. Supports two methods:

| Operation      | Description                                                                                                                                                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Block IP**   | Block one or multiple IP addresses. Supports two methods: **Quarantine** (uses FortiGate's built-in user banning with configurable TTL for automatic unblocking) or **Policy-based** (creates address objects and adds them to an address group linked to a deny policy). |
| **Unblock IP** | Remove IP addresses from the block list using the same method they were blocked with.                                                                                                                                                                                     |

**Parameters:**

- **Block Method**: Choose between `Quarantine Based` or `Policy Based`
- **IP Addresses**: Comma-separated list of IPs to block/unblock (e.g., `1.1.1.1, 2.2.2.2`)
- **Time to Live** (Quarantine only): Duration before automatic unblock (1 hour to 1 year, or custom)
- **Policy Name** (Policy-based only): Name of the deny policy
- **Address Group Name** (Policy-based only): Name of the address group for blocked IPs

---

### URL Block

Manage URL blocking through FortiGate's web filtering capabilities.

| Operation       | Description                                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------------------------- |
| **Block URL**   | Add URLs to a web filter blocklist. Creates a new URL filter entry with the specified URLs set to block action. |
| **Unblock URL** | Remove URLs from the blocklist (requires the specific URL filter ID).                                           |

**Parameters:**

- **URLs**: Comma-separated list of URLs to block/unblock (e.g., `malware.com, phishing.net`)
- **Web Filter Profile**: Name of the web filter profile to use (default: `default`)

---

### Address

Create and manage firewall address objects that can be used in policies and address groups.

| Operation  | Description                                                                     |
| ---------- | ------------------------------------------------------------------------------- |
| **Create** | Create a new firewall address object with the specified type and configuration. |
| **Get**    | Retrieve one or all firewall addresses. Leave name empty to get all addresses.  |
| **Update** | Modify an existing firewall address configuration.                              |
| **Delete** | Remove a firewall address object from the configuration.                        |

**Parameters:**

- **Address Category**: `IPv4 Address` or `IPv6 Address`
- **Address Name**: Unique identifier for the address object
- **Type**: The address type determines additional required fields:
  - `Subnet`: Requires subnet in CIDR notation (e.g., `10.0.0.0/24`) or IP with mask (e.g., `10.0.0.1 255.255.255.0`)
  - `IP Range`: Requires start IP and end IP (e.g., `10.0.0.1` to `10.0.0.100`)
  - `FQDN`: Requires fully qualified domain name (e.g., `example.com`)
  - `Geography`: Requires two-letter country code (e.g., `US`, `CN`, `RU`)
- **Comment**: Optional description for the address object

---

### Address Group

Organize multiple address objects into groups for easier policy management.

| Operation  | Description                                           |
| ---------- | ----------------------------------------------------- |
| **Create** | Create a new address group with initial members.      |
| **Update** | Add or remove members from an existing address group. |
| **Delete** | Remove an address group from the configuration.       |

**Parameters:**

- **Group Category**: `IPv4 Group` or `IPv6 Group`
- **Group Name**: Unique identifier for the address group
- **Members** (Create): Comma-separated list of address names to add (e.g., `address1, address2`)
- **Add Members** (Update): Address names to add to the group
- **Remove Members** (Update): Address names to remove from the group
- **Comment**: Optional description for the group

---

### Policy

Create and manage firewall policies that control traffic flow between interfaces.

| Operation  | Description                                                                                                          |
| ---------- | -------------------------------------------------------------------------------------------------------------------- |
| **Create** | Create a new firewall policy with full configuration including interfaces, addresses, services, action, and logging. |
| **Get**    | Retrieve one or all firewall policies. Leave ID empty to get all policies.                                           |
| **Update** | Modify an existing policy's settings including status, addresses, action, NAT, and logging.                          |
| **Delete** | Remove a firewall policy from the configuration.                                                                     |

**Create Parameters:**

- **Policy Name**: Descriptive name for the policy
- **Incoming Interface**: Source interface (e.g., `port1`, `wan1`)
- **Outgoing Interface**: Destination interface (e.g., `port2`, `lan`)
- **Source Address**: Source address or group name (use `all` for any)
- **Destination Address**: Destination address or group name (use `all` for any)
- **Service**: Service or protocol (e.g., `ALL`, `HTTP`, `HTTPS`)
- **Schedule**: When the policy is active (default: `always`)
- **Action**: `Accept` or `Deny`
- **NAT**: Enable/disable NAT (only for Accept action)
- **Log Traffic**: `All`, `UTM`, or `Disable`
- **Comment**: Optional policy description

**Update Parameters:**

- **Policy ID**: The ID of the policy to update
- **Update Fields**: Collection of fields to modify:
  - Name, Status (enable/disable)
  - Add/Remove Source Addresses
  - Add/Remove Destination Addresses
  - Comment
- **Action**, **NAT**, **Log Traffic**: Can also be modified

---

### System

Execute system-level operations and retrieve logs.

| Operation             | Description                                                                                                                            |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Execute Command**   | Run CLI commands directly on the FortiGate. Useful for diagnostics and advanced configurations not available through other operations. |
| **Get System Events** | Retrieve system event logs with optional filtering. Returns security events, admin actions, and system notifications.                  |

**Execute Command Parameters:**

- **Commands**: CLI command to execute (e.g., `diagnose sys session list`, `get system status`)

**Get System Events Parameters:**

- **Filter Query**: Filter expression for events (e.g., `user=*"admin"`, `level=*"emergency"`)
- **Rows**: Maximum number of events to return (default: 100)

---

### Common Parameters

All operations support these common parameters:

- **VDOM**: Virtual domain to operate on. Leave empty to use the VDOM configured in credentials (default: `root`)

## Credentials

To use this node, you need to create an API key on your FortiGate device:

1. Log in to your FortiGate web interface
2. Navigate to **System > Administrators**
3. Create a new **REST API Admin**
4. Configure the appropriate permissions for the operations you need
5. Copy the generated API key

When configuring the credentials in n8n:

| Field                 | Description                                                                |
| --------------------- | -------------------------------------------------------------------------- |
| **Hostname**          | The IP address or hostname of your FortiGate (e.g., `https://192.168.1.1`) |
| **Port**              | The management port (default: `443`)                                       |
| **API Key**           | The API key generated in step 4                                            |
| **VDOM**              | Virtual domain to use (default: `root`)                                    |
| **Ignore SSL Issues** | Enable if using self-signed certificates                                   |

## Compatibility

Tested with FortiOS 7.x. Should work with FortiOS 6.4+ that supports REST API v2.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [FortiGate REST API documentation](https://docs.fortinet.com/document/fortigate/7.0.0/administration-guide/940602/using-apis)

## Version history

### 0.1.0

Initial release with support for:

- IP blocking (quarantine and policy-based)
- URL blocking
- Address management (IPv4/IPv6)
- Address group management
- Firewall policy management
- System commands and event logs

## Disclaimer

This is an unofficial community node and is not affiliated with, endorsed by, or sponsored by Fortinet, Inc. FortiGate, FortiOS, and Fortinet are registered trademarks of Fortinet, Inc. in the United States and other countries.

This node is provided "as is" without warranty of any kind. Use at your own risk. The authors are not responsible for any damage or issues that may arise from using this node.

Always test in a non-production environment before deploying to production systems.
