// 歌单数据:加歌/删歌改这个数组即可, music.astro 自动导入。
// 两种歌曲类型:
//  - type 'youtube':YouTube 音源(版权歌的合法替代),src 填视频 ID
//  - type 'url':CC/免版权音频直链,src 填音频地址
// cover:网易云专辑图直链;duration/added/cover 可选
export default [
	{
		title: '踮起脚尖爱',
		artist: '洪佩瑜',
		type: 'youtube',
		src: 'tLDk2DueeMI',
		duration: '4:45',
		cover: 'https://p1.music.126.net/-q7msztpfj0x240RUx8PHA==/109951167145901922.jpg',
		added: '2026-11-13'
	},
	{
		title: '六等星の夜 Magic Blue ver.',
		artist: 'Aimer',
		type: 'youtube',
		src: 'ar9Q4VRp71Y',
		duration: '5:51',
		cover: 'https://p2.music.126.net/0rtOR9T2Duf0RaL3ABl0xw==/109951171371909959.jpg',
		added: '2026-11-13'
	},
	{
		title: '蓝天',
		artist: '黄义达',
		type: 'youtube',
		src: '5W6tz-wyB9M',
		duration: '4:37',
		cover: 'https://p1.music.126.net/c481fAG1i1Leen0OT6gBOA==/109951167344773039.jpg',
		added: '2026-11-13'
	},
	{
		title: '爱你',
		artist: '陈芳语',
		type: 'youtube',
		src: 'KGrulNiJ6Uc',
		duration: '4:02',
		cover: 'https://i.ytimg.com/vi/KGrulNiJ6Uc/hqdefault.jpg',
		added: '2026-11-13'
	},
	{
		title: '忘记时间',
		artist: '胡歌',
		type: 'youtube',
		src: 'vi7W60XyOlg',
		duration: '4:23',
		cover: 'https://p2.music.126.net/95TcQghGMiaAl5363ZTJbA==/109951163200250165.jpg',
		added: '2026-11-13'
	},
	{
		title: '一直很安静',
		artist: '阿桑',
		type: 'youtube',
		src: 'OC6k-fm09CQ',
		duration: '4:07',
		cover: 'https://p2.music.126.net/mN9uAulDAUbmFleuAaUIRA==/109951165694514502.jpg',
		added: '2026-11-19'
	},
	{
		title: '風見鶏',
		artist: 'DEPAPEPE',
		type: 'youtube',
		src: 'sCYmjN6WieE',
		duration: '4:36',
		cover: 'https://p2.music.126.net/SL0bil-JVgUAFfHrU44KHg==/109951167953856872.jpg',
		added: '2026-11-15'
	},
	{
		title: '流れ行く雲',
		artist: '岸部真明',
		type: 'youtube',
		src: 'k2PxWekEQ6k',
		duration: '6:22',
		cover: 'https://p2.music.126.net/lWJ3BcNwHXnrpErxEDsODg==/109951174016322558.jpg',
		added: '2026-11-17'
	},
	{
		title: '远方的寂静',
		artist: '林海',
		type: 'youtube',
		src: 'Q68sphWJuRI',
		duration: '3:30',
		cover: 'https://p2.music.126.net/pIfsA4TfWrCVZyXbdjVdGw==/109951169230403295.jpg',
		added: '2026-11-17'
	},
	{
		title: 'Perfect',
		artist: 'Ed Sheeran',
		type: 'youtube',
		src: '2Vv-BfVoq4g',
		duration: '4:39',
		cover: 'https://p2.music.126.net/99_i681E6ZE74t_xue6PUA==/109951166151204092.jpg',
		added: '2026-11-19'
	},
	{
		title: 'Sparkle - movie ver.',
		artist: 'RADWIMPS',
		type: 'youtube',
		src: 'tpH8TEkKQI4',
		duration: '8:55',
		cover: 'https://p2.music.126.net/UoHin_i29CVJr4gKPEY1kQ==/109951171836647530.jpg',
		added: '2026-11-19'
	},
	{
		title: 'SnowDreams',
		artist: 'Bandari',
		type: 'youtube',
		src: '7MOTIeJLqbs',
		duration: '5:02',
		cover: 'https://p1.music.126.net/iGO5EJUvhzG0JP_O1bcT1w==/109951174178319841.jpg',
		added: '2026-11-19'
	},
	{
		title: "Annie's Wonderland",
		artist: 'Bandari',
		type: 'youtube',
		src: 'taz3AFYzAmQ',
		duration: '3:26',
		cover: 'https://p2.music.126.net/Ex-4yaDAxLRzcF8RZXbRKQ==/109951174178315299.jpg',
		added: '2026-11-19'
	},
	{
		title: '星茶会',
		artist: '灰澈',
		type: 'youtube',
		src: 'Ycc7ZW27VEY',
		duration: '3:17',
		cover: 'https://p1.music.126.net/BZZooR0SG8_wxlU3-r2FOg==/109951169986890730.jpg',
		added: '2026-11-19'
	},
	{
		title: 'A Thousand Years',
		artist: 'Christina Perri',
		type: 'youtube',
		src: 'rtOvBOTyX00',
		duration: '4:48',
		cover: 'https://p1.music.126.net/3b9Qtu_aVyGvJiz60M0ACw==/109951167587259721.jpg',
		added: '2026-11-21'
	},
	{
		title: '海枯石烂',
		artist: 'Olivia Ong',
		type: 'youtube',
		src: 'b5EFKNmeovM',
		duration: '4:55',
		// 封面:Spotify《Romance》(王儷婷) 官方专辑封面,存本地避免直链失效
		cover: '/blog/covers/haikushilan.jpg',
		added: '2026-11-23'
	},
	{
		title: 'Date',
		artist: 'RADWIMPS',
		type: 'youtube',
		src: 'FtMhJH_rui4',
		duration: '4:05',
		// 封面:Spotify《Your Name.》官方专辑封面
		cover: '/blog/covers/date.jpg',
		added: '2026-11-23'
	},
	{
		title: 'Big Big World',
		artist: 'Emilia',
		type: 'youtube',
		src: 'wpkS2DU_qMs',
		duration: '3:34',
		// 封面:Spotify《Big Big World》官方专辑封面
		cover: '/blog/covers/bigbigworld.jpg',
		added: '2026-11-23'
	},
	{
		title: '送你一朵小红花',
		artist: '赵英俊',
		type: 'youtube',
		src: '5dA6S_1aRr8',
		duration: '3:52',
		// 封面:Spotify《送你一朵小红花 - Single》官方封面
		cover: '/blog/covers/xiaohonghua.jpg',
		added: '2026-11-25'
	},
	{
		title: '忙碌的生活「人山人海」',
		artist: '时空储蓄罐',
		type: 'youtube',
		src: 'JeDUkQlBR14',
		duration: '2:04',
		// 封面:网易云《忙しい生活「人山人海」》官方专辑封面
		cover: '/blog/covers/busy-live-crowd.jpg',
		added: '2026-11-27'
	},
	{
		title: '家族の時間（『天気の子』より） (Piano Ver.)',
		artist: 'Piano Echoes',
		type: 'youtube',
		src: 'D_N11vt5gZE',
		duration: '2:29',
		// 封面:网易云《天気の子 新海誠作品〜ピアノで聴くアニメ映画音楽》官方专辑封面
		cover: '/blog/covers/kazoku-no-jikan-piano.jpg',
		added: '2026-11-27'
	},
	{
		title: '海鸥',
		artist: '逃跑计划',
		type: 'youtube',
		src: 'hFVIh_XKawY',
		duration: '3:46',
		// 封面:网易云《回到海洋》官方专辑封面
		cover: '/blog/covers/seagull.jpg',
		added: '2026-11-29'
	}
];
