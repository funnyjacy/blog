import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().nullish(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// 视频文章:填 public 下的视频路径(带 /blog 前缀),文章页顶部渲染播放器,首页标题带「视频」标签
			video: z.string().optional(),
			videoPoster: z.string().optional(),
		}),
});

export const collections = { blog };
