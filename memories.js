// 素材替换说明：
// 1. 将照片放进 assets/images，并把 image 改成对应路径；建议使用 1200px 以内的 WebP/JPG。
// 2. 将五段语音放进 assets/audio，并把 envelopeAudio 改成对应路径；建议使用压缩后的 MP3。
// 3. 每章的 envelopeLetter 是一个段落数组，适合写 2–4 段短笺。

export const chapters = [
  { id: 'blessing', index: 1, title: '祝福与愿望', shortTitle: '写给你的祝福', subtitle: '愿 22 岁的小唐，天天开心少焦虑多喜乐。', starCount: 4, accent: '#ff6f91', envelopeTitle: '第一封信 · 关于祝福', envelopeAudio: 'assets/audio/voice-1.mp3', seal: '♥', sealClass: 'seal-heart', envelopeLetter: ['小唐生日快乐！今天就是你的爱心岁22岁了，虽然我不能在你身边陪你一起过，不过再过几天我们就能再次见面了。希望你的 22 岁，依旧有很多被爱着的时刻，幸福的时刻，幸运的时刻，惊喜的时刻。希望你能做自己喜欢的事，不要太焦虑于一些方向，勇敢向前成功实现自己的目标，也能保持本心永远是我的小唐。', '当你觉得很累很迷茫的时候，不妨慢下来和我讲，我肯定会一直站在你这一边的，还有你爸爸妈妈姐姐家人们。小唐小唐不怕困难，勇往直前！'] },
  { id: 'first-meet', index: 2, title: '初见回忆', shortTitle: '我们第一次见面', subtitle: '命运的齿轮从第一次见到你就开始转动了。', starCount: 5, accent: '#e88ba5', envelopeTitle: '第二封信 · 关于初见', envelopeAudio: 'assets/audio/voice-2.mp3', seal: '★', sealClass: 'seal-star', envelopeLetter: ['真是缘分注定，要不是22年那天我们解开误会了，我们可能这辈子完全没有交集。我还清晰地记得第一次见到你的时候，是22年末的寒假，经过几个月的异地“网恋”后见面，心里很激动又害羞的感觉，我不太主动，还是你先牵起我的手。后面不知道为什么你变得比我害羞了，不过不重要，我们在一起就行，小唐我最爱你，嘻嘻。', '说起来还要那一天的中秋节，我们才能在一起哈哈哈。'] },
  { id: 'present', index: 3, title: '现在', shortTitle: '正在一起的日子', subtitle: '平凡日子因为有你，变得很值得记住。', starCount: 4, accent: '#56a99a', envelopeTitle: '第三封信 · 关于现在', envelopeAudio: 'assets/audio/voice-3.mp3', seal: '✿', sealClass: 'seal-flower', envelopeLetter: ['我很喜欢现在的我们，虽然大多时候相隔千里，只能通过手机联系，但是我们还是可以很开心的分享着喜怒哀乐日常琐事，我还是你的军师，帮你做一些线上创作。马上放暑假，我们又能见面了，我超级期待，可惜只有十几天时间不长，不过我们也会很开心的一起玩，珍惜每一刻，我们要一起努力争取早点在一起生活。', '“最好的浪漫，不一定是盛大的惊喜，也可以是我们可以把普通的一天也过得很认真。”（这句话我保留了，好听嘿嘿）'] },
  { id: 'future', index: 4, title: '未来', shortTitle: '想和你去的地方', subtitle: '前面的路还很长，我们慢慢走。', starCount: 4, accent: '#8e78c5', envelopeTitle: '第四封信 · 关于未来', envelopeAudio: 'assets/audio/voice-4.mp3', seal: '☾', sealClass: 'seal-moon', envelopeLetter: ['时间过得真快，我们在一起也快四年了认识了居然有十年了，我们可是十年老同学。以后我还想和你一起去更多地方看更多的风景，吃更多好吃的，经历一些更有趣更深刻的事情。所以我们现在都要努力，为未来的我们创造更好的条件，但是也不要太焦虑于未来，不管怎么样我们都会在一起的。', '未来也不一定每一步都计划好，走一步算一步也不是不行，只要一直都是和你在一起就好。'] },
  { id: 'us', index: 5, title: '我们', shortTitle: '我们的优点与匹配', subtitle: '我们不一样的地方，刚好拼成了我们。', starCount: 5, accent: '#d99558', envelopeTitle: '第五封信 · 关于我们', envelopeAudio: 'assets/audio/voice-5.mp3', seal: '∞', sealClass: 'seal-infinity', envelopeLetter: ['我喜欢你的温柔、体贴、真诚、善良、可爱、漂亮、勤快、乐观、有进取心、聪明机灵、善良、孝顺、有礼貌巴拉巴拉一大堆优点，也喜欢你愿意耐心听我说话、愿意和我一起把问题变好解决。', '我们当然不是完全一样的人，有不同的性格、兴趣爱好。我容易生闷气后，就不爱说话了，你做事又比较风风火火，忙的不可开交很沉浸。因为这个我们有很多次矛盾，但我们的不同没有把彼此推开，我们学会了理解、包容和靠近。在未来我会更加包容理解你，你也是。', '谢谢小唐成为我最重要的人，也成为我最信任最好的朋友。最后再次祝小唐22岁生日快乐，天天开心保持smile。'] }
];

export const stars = [
  { id: 's01', chapterId: 'blessing', number: 1, title: '愿你一直被爱和幸福包围', text: '看我给你做的爱心雪，说明我对你的爱很真诚雪白，因为你值得被爱。', image: 'assets/images/memory-01.jpg', alt: '祝福照片一' },
  { id: 's02', chapterId: 'blessing', number: 2, title: '愿你做喜欢的事', text: '希望小唐想做什么就勇敢去做，身后永远有我们支持着你。', image: 'assets/images/memory-02.jpg', alt: '祝福照片二' },
  { id: 's03', chapterId: 'blessing', number: 3, title: '愿你常常开心', text: '小唐非常乐观阳光，即使不在一起也会分享很多有趣的事，希望我们每天都很开心。', image: 'assets/images/memory-03.jpg', alt: '祝福照片三' },
  { id: 's04', chapterId: 'blessing', number: 4, title: '愿你永远是你自己', text: '不必迎合谁的期待不必太在意他人的目光，本来的样子就已经很好。', image: 'assets/images/memory-04.jpg', alt: '祝福照片四' },
  { id: 's05', chapterId: 'first-meet', number: 5, title: '第一次收到礼物', text: '22年圣诞节送我的圣诞树，我还发了QQ动态。', image: 'assets/images/memory-05.jpg', alt: '初见照片一' },
  { id: 's06', chapterId: 'first-meet', number: 6, title: '第一次牵手', text: '我还很害羞，是小唐主动牵起了我的手。', image: 'assets/images/memory-06.jpg', alt: '初见照片二' },
  { id: 's07', chapterId: 'first-meet', number: 7, title: '第一次送你花', text: '23年你生日那天送给你的，我在花店坐立不安感觉很害羞，嘿嘿。', image: 'assets/images/memory-07.jpg', alt: '初见照片三' },
  { id: 's08', chapterId: 'first-meet', number: 8, title: '第一次过恋爱纪念日', text: '23年国庆节第一年纪念日，虽然我们前一天还发生了不愉快', image: 'assets/images/memory-08.jpg', alt: '初见照片四' },
  { id: 's09', chapterId: 'first-meet', number: 9, title: '第一次来我家且第一次给我做饭', text: '24年国庆节回家，我半夜来接你，第二天给我做饭（好吃）', image: 'assets/images/memory-09.jpg', alt: '初见照片五' },
  { id: 's10', chapterId: 'present', number: 10, title: '现在的我们', text: '我们大多时候相隔千里，分享着平凡日子中的趣事。', image: 'assets/images/memory-10.jpg', alt: '现在照片一' },
  { id: 's11', chapterId: 'present', number: 11, title: '跨越千里来找小唐', text: '兰州好不好玩我忘了，但是跟你在一起很好玩，当然你也跨越了两次千里来找我。', image: 'assets/images/memory-11.jpg', alt: '现在照片二' },
  { id: 's12', chapterId: 'present', number: 12, title: '一起吃过的饭', text: '来贵阳吃的烧烤，好吃的东西要和你一起分享，即使不在身边，每天吃饭前要先给你打卡拍照。', image: 'assets/images/memory-12.jpg', alt: '现在照片三' },
  { id: 's13', chapterId: 'present', number: 13, title: '你在身边就很好', text: '不一定要一直说话，只要你在我就觉得很安心。', image: 'assets/images/memory-13.jpg', alt: '现在照片四' },
  { id: 's14', chapterId: 'future', number: 14, title: '想和你一起去旅游', text: '我们已经去过兰州和贵阳了，之后我们还会去更多的地方。', image: 'assets/images/memory-14.jpg', alt: '未来照片一' },
  { id: 's15', chapterId: 'future', number: 15, title: '想和你一起长大', text: '永远愿意和你一起更新我们自己的故事。', image: 'assets/images/memory-15.jpg', alt: '未来照片二' },
  { id: 's16', chapterId: 'future', number: 16, title: '想把生活过得更好', text: '快要毕业了我们一起努力，也一起给彼此留一点慢下来的时间。', image: 'assets/images/memory-16.jpg', alt: '未来照片三' },
  { id: 's17', chapterId: 'future', number: 17, title: '下一站也要牵手', text: '虽然未来很长还有很多未知，但希望每一次出发我们都商量。', image: 'assets/images/memory-17.jpg', alt: '未来照片四' },
  { id: 's18', chapterId: 'us', number: 18, title: '你的温柔体贴', text: '我喜欢你对我的温柔体贴，一直在照亮我。', image: 'assets/images/memory-18.jpg', alt: '我们的优点一' },
  { id: 's19', chapterId: 'us', number: 19, title: '你的耐心', text: '你愿意听我慢慢说，和我一起想解决办法。', image: 'assets/images/memory-19.jpg', alt: '我们的优点二' },
  { id: 's20', chapterId: 'us', number: 20, title: '我们的互补', text: '你让我更柔软，我让你更安心，我们刚好可以互补。', image: 'assets/images/memory-20.jpg', alt: '我们的优点三' },
  { id: 's21', chapterId: 'us', number: 21, title: '我们的默契', text: '我觉得我们就是很默契般配，平时不用说都知道对方在想什么。', image: 'assets/images/memory-21.jpg', alt: '我们的优点四' },
  { id: 's22', chapterId: 'us', number: 22, title: '我们选择了彼此', text: '我们三观性格肯定不是完全一样的，但是我们愿意一直理解和靠近。', image: 'assets/images/memory-22.jpg', alt: '我们的优点五' }
];
