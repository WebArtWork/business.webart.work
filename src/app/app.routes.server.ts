import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
	{
		path: 'theory',
		renderMode: RenderMode.Client,
	},
	{
		path: 'theory/:slug',
		renderMode: RenderMode.Client,
	},
	{
		path: 'practice',
		renderMode: RenderMode.Client,
	},
	{
		path: 'practice/:slug',
		renderMode: RenderMode.Client,
	},
	{ path: '**', renderMode: RenderMode.Prerender },
];
