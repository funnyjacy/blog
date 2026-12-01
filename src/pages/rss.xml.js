import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export async function GET(context) {
	// 新文章在前,与首页列表顺序一致(默认 getCollection 顺序无保证)
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		// 频道链接指向博客本身,否则订阅器点进标题会落到 GitHub Pages 根目录(404)
		customData: `<link>${new URL(base + '/', context.site)}</link>`,
		items: posts.map((post) => ({
			title: post.data.title,
			pubDate: post.data.pubDate,
			...(post.data.description ? { description: post.data.description } : {}),
			link: `${base}/${post.id}/`,
		})),
	});
}
