import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ArgosApi implements ICredentialType {
	name = 'argosApi';

	displayName = 'Argos API';

	icon: Icon = { light: 'file:../icons/argos.png', dark: 'file:../icons/argos.png' };

	documentationUrl =
		'https://dashboard-argos.ezyostudio.com/docs';

	properties: INodeProperties[] = [
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=token {{$credentials?.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://argos.ezyostudio.com/',
			url: '/',
			method: 'GET',
		},
	};
}
