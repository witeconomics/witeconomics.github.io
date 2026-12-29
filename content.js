// Each language pair contains Simplified Chinese followed by English.
const profile = 'https://ll.wit.edu.cn/info/1043/3291.htm';
const email = 'jiachao.peng@wit.edu.cn';
const papers = [
  {
    id:'upgrade', year:2026, authors:'Xiangyi Lu, Jianzhong Xiao, Jiachao Peng, Shurui Jiang & Lin Wang',
    title:'Energy intensive industry upgrading: the empirical analysis based on global value chain and product space',
    journal:'Humanities and Social Sciences Communications', doi:'10.1057/s41599-025-06191-y'
  },
  {
    id:'patent', year:2025, authors:'Li Yuan, Jing Tao, Jun Sun & Jiachao Peng',
    title:'Does the green patent pre-examination program reduce environmental pollution?',
    journal:'Humanities and Social Sciences Communications', doi:'10.1057/s41599-025-05619-9'
  },
  {
    id:'solar', year:2025, authors:'Jiaxin Li, Chaofan Wang, Jiachao Peng, Jing Shuai & Chuanmin Shuai',
    title:'Impoverished villagers’ solar PV adoption in rural China: A perspective of agent intervention, economic benefit perception and sense of community',
    journal:'Energy', doi:'10.1016/j.energy.2024.134250'
  },
  {
    id:'risk', year:2025, authors:'彭甲超、李浩楠、肖建忠', url:'https://cjoe.cjoe.ac.cn/CN/10.12012/CJoE2024-0262',
    title:'高碳行业的气候转型风险冲击与行业溢出', journal:'计量经济学报', doi:'10.12012/CJoE2024-0262'
  },
  {
    id:'ai', year:2025, authors:'郑坤、彭甲超', title:'人工智能政策对中国制造业绿色低碳转型的影响效应分析',
    journal:'能源研究与管理', doi:'10.16056/j.2096-7705.2025.01.003', url:'https://epjournal.csee.org.cn/zh/article/doi/10.16056/j.2096-7705.2025.01.003/'
  },
  {
    id:'industry', year:2024, authors:'田嘉莉、毛靖宇、彭甲超、姚婷婷、付书科',
    title:'重污染企业减污降碳协同效应时空分异特征及其驱动因素分析——来自A股100家企业的证据',
    journal:'生态环境学报', doi:'10.16258/j.cnki.1674-5906.2024.11.001', url:'https://www.jeesci.com/CN/10.16258/j.cnki.1674-5906.2024.11.001'
  }
];
const books = [
  {year:2026, title:'数字化转型与能源产业链供应链价值链高质量发展', authors:'彭甲超', journal:'武汉大学出版社'},
  {year:2025, title:'Advancing Carbon Reduction and Pollution Control Policies Management: Theoretical, Application, and Future Impacts', authors:'Jiachao Peng, Hui Wang & Le Wen', journal:'Frontiers Media'},
  {year:2025, title:'太阳能光伏扶贫项目减贫效率研究——基于中国8省52个贫困村的实证分析', authors:'李嘉欣、彭甲超、孟戈', journal:'中国财政经济出版社'},
  {year:2024, title:'Industrial Chain, Supply Chain and Value Chain in the Energy Industry: Opportunities and Challenges', authors:'Jiachao Peng, Le Wen, Jianzhong Xiao, Ming Yi & Mingyue (Selena) Sheng', journal:'MDPI Books',doi:'10.3390/books978-3-7258-1200-4'},
  {year:2024, title:'中国天然气全产业链市场安全问题研究', authors:'肖建忠、彭甲超', journal:'人民出版社'},
  {year:2023, title:'要素市场扭曲、市场势力与能源企业全要素生产率', authors:'彭甲超', journal:'中国财政经济出版社'},
  {year:2021, title:'长江经济带制造业绿色创新效率研究', authors:'易明、彭甲超、刘志高', journal:'中国社会科学出版社'},
  {year:2021, title:'长江经济带经济高质量发展测试研究', authors:'付书科、彭甲超等', journal:'中国地质大学出版社'},
  {year:2017, title:'国家创新驱动战略背景下的区域技术转移研究', authors:'易明、彭甲超、王腾', journal:'中国地质大学出版社'}
];
const projects = [
  {
    label:['国家自然科学基金青年项目 · 72303174','National Natural Science Foundation of China · 72303174'],
    title:['关键核心技术创新驱动能源全产业链绿色转型机理与效率提升策略研究','How advances in core technologies can make the energy supply chain greener'],
    note:['发电厂省下的能源，会不会在运输和使用环节又消耗掉？把能源从生产到消费的各个环节连起来看，才能找到真正提高整体效率的技术。','Do savings at the power plant survive delivery and end use? This project examines where new technology could improve efficiency across the energy supply chain.'],
    link:'https://epjournal.csee.org.cn/zh/article/doi/10.16056/j.2096-7705.2025.01.003/',
    linkText:['相关论文与资助信息','Related paper and funding']
  },
  {
    label:['国家统计局统计科学研究项目 · 2022','National Bureau of Statistics of China · 2022'],
    title:['我国创新型县（市）建设进展评估及深入推进对策研究','Assessing progress in China’s innovation-oriented counties and cities'],
    note:['两个县的专利数量相同，当地企业用上新技术的机会也一样吗？这项课题关注如何衡量县域创新进展，以及下一步可以从哪里着手。','Two counties have the same number of patents. Are local businesses equally able to use the technology? The project looks at how to measure local innovation and where to focus future efforts.'],
    link:'https://news.wit.edu.cn/info/1041/317441.htm',linkText:['查看立项报道','University announcement']
  }
];
const stories = [
  {
    id:'solar', art:'solar', icon:'leaf', topic:['能源转型','Energy transition'],
    title:['农户为什么愿意安装光伏板？','What makes rural families want to go solar?'],
    lead:['走访 1,251 户家庭，了解驻村帮扶和收益预期如何影响农户的选择。','A survey of 1,251 households explores the role of local support and expected income.'],
    paras:[
      ['一块光伏板能发多少电，工程师可以估算。可对考虑安装的家庭来说，谁来解释收益怎么算、钱能不能拿到，同样值得关心。','Engineers can estimate how much electricity a solar panel will generate. A family considering installation may also want to know who can explain the payments and whether they can count on that income.'],
      ['研究团队访谈了中国农村的 1,251 户困难家庭，分析驻村帮扶人员的参与、农户对经济收益的判断以及他们采用光伏的意愿。','The researchers interviewed 1,251 low-income rural households in China, looking at contact with village support officials, perceptions of financial benefits and willingness to adopt solar power.'],
      ['在受访家庭中，驻村帮扶人员参与越多，农户越愿意采用光伏。研究发现，其中一个原因是农户更能感受到光伏可能带来的经济收益。','Households that reported more involvement by village officials were more willing to adopt solar power. A stronger perception of potential financial benefits explained part of that relationship.'],
      ['这里衡量的是意愿。要判断一项光伏项目能否让家庭长期增收，还要追踪实际安装、发电和收益分配情况。','The survey measured intentions. Assessing long-term income would also require tracking installation, electricity output and the distribution of payments.']
    ]
  },
  {
    id:'patent', art:'city', icon:'city', topic:['绿色创新','Green innovation'],
    title:['绿色专利审批提速，能减少污染吗？','Can faster green patents reduce pollution?'],
    lead:['从一项专利到一座城市，追踪绿色技术如何影响二氧化硫和粉尘排放。','Following the link between patent review and emissions of sulfur dioxide and dust.'],
    paras:[
      ['一家企业研发出新的除尘装置。如果更快拿到专利，它可能更早找到合作方，让设备走进更多工厂。这种变化能在一座城市的排放数据中看出来吗？','Imagine a company developing a dust filter. Earlier patent protection could help it reach manufacturers sooner. Would the difference be large enough to show up in city emissions?'],
      ['各地知识产权保护中心陆续设立，为绿色发明开通快速预审通道。研究团队用 2012 至 2021 年的城市数据，把试点城市设立中心前后的排放变化与同期对照城市的变化作比较。','As cities opened intellectual property protection centers at different times, green inventions gained access to faster review. Using data from 2012 to 2021, the team compared changes in emissions in pilot cities with changes in comparison cities over the same period.'],
      ['研究估计，试点城市的二氧化硫和粉尘排放显著下降。进一步分析显示，绿色创新增加、技术转让更活跃，以及高污染企业进入减少，都可能发挥了作用。','The study estimates that sulfur dioxide and dust emissions fell significantly in pilot cities. More green innovation, greater technology transfer and fewer new pollution-intensive firms may all have contributed.'],
      ['这两项指标反映空气污染。若要回答这项政策能否减缓气候变化，还需要单独评估温室气体排放。','These measures track air pollution. Assessing the climate impact of the program would require separate estimates of greenhouse gas emissions.']
    ]
  },
  {
    id:'industry', art:'industry', icon:'factory', topic:['减污降碳','Industrial emissions'],
    title:['工厂减了污染，也能少排碳吗？','Can factories cut air pollution and carbon together?'],
    lead:['跟踪 100 家上市企业，观察哪些因素让减污与降碳更容易同步。','Fifteen years of data from 100 listed companies reveal when the two goals align.'],
    paras:[
      ['在烟囱末端加装过滤设备，可以拦住粉尘，但设备运转也要用电。如果改进生产工艺、少烧一些煤，就有可能同时减少粉尘和二氧化碳排放。','A filter at the end of a smokestack can capture dust but also needs electricity. Changing a production process to burn less coal could reduce both dust and carbon dioxide.'],
      ['研究团队追踪了 2008 至 2022 年中国重污染行业的 100 家 A 股上市公司，用一个协同指标描述减污与降碳配合得有多好。','Researchers tracked 100 companies listed on China’s A-share market in pollution-intensive industries from 2008 to 2022. An index captured how closely pollution and carbon reduction worked together.'],
      ['样本的协同指标均值从 0.476 升至 0.490，地区差距逐渐缩小。生产率较高、绿色技术创新较多的企业，往往也有更好的协同表现。','The average index rose from 0.476 to 0.490 as regional gaps narrowed. Firms with higher productivity and more green innovation tended to perform better on this measure.'],
      ['指标上升描述的是两个目标之间的配合程度。要知道少排了多少吨碳，仍需查看实际排放量。','A higher score describes how closely the two objectives align. To learn how many tonnes of carbon were avoided, we would need actual emissions data.']
    ]
  }
];
