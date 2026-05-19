export const siteData = {
  brand: {
    name: "毛球小院",
    title: "毛球小院 | 宠物洗护与护理预约",
    subtitle: "Pet Grooming Studio",
    tagline: "一宠一巾一消毒 · 可视化护理",
    description:
      "给猫咪和狗狗一个放松、干净、被认真对待的洗护日。温和清洁、皮毛护理、造型修剪和上门接送，一次预约都安排好。",
  },
  navItems: [
    { href: "#services", label: "洗护项目" },
    { href: "#process", label: "护理流程" },
    { href: "#pricing", label: "套餐价格" },
    { href: "#gallery", label: "门店环境" },
    { href: "#visit", label: "到店信息" },
  ],
  highlights: [
    { value: "35+", label: "项洗护检查清单" },
    { value: "1v1", label: "护理师全程负责" },
    { value: "20:30", label: "最晚可预约时段" },
    { value: "4.9", label: "附近宠主评分" },
  ],
  services: [
    {
      title: "狗狗洗护",
      image:
        "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=900&q=80",
      alt: "小狗洗护服务",
      description:
        "温和沐浴、护毛、吹干、梳毛、耳眼清洁、脚底毛与指甲护理。",
      tags: ["短毛犬", "长毛犬", "幼犬友好"],
    },
    {
      title: "猫咪护理",
      image:
        "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?auto=format&fit=crop&w=900&q=80",
      alt: "猫咪护理服务",
      description:
        "低刺激清洁、去浮毛、局部修剪、毛结处理，独立安静空间完成。",
      tags: ["低应激", "去浮毛", "长毛猫"],
    },
    {
      title: "造型修剪",
      image:
        "https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?auto=format&fit=crop&w=900&q=80",
      alt: "宠物造型修剪",
      description:
        "按犬种、季节和生活习惯定制造型，兼顾可爱、好打理和皮肤透气。",
      tags: ["泰迪造型", "局部精修", "赛级梳理"],
    },
  ],
  process: [
    {
      title: "入店评估",
      description:
        "确认年龄、疫苗、皮肤状态、毛结程度和敏感区域，给出护理建议。",
    },
    {
      title: "分区清洁",
      description: "眼耳、足底、腹部和尾部单独处理，洗剂按皮毛状态调整。",
    },
    {
      title: "低噪吹干",
      description:
        "用循序渐进的风量和温度完成吹干，减少紧张和毛根潮湿。",
    },
    {
      title: "护理报告",
      description:
        "结束后同步耳道、皮肤、指甲、毛结和体重记录，方便后续照护。",
    },
  ],
  pricing: [
    {
      title: "基础香波洗护",
      description: "沐浴、吹干、梳毛、耳眼清洁、指甲修剪",
      price: "¥88起",
    },
    {
      title: "深层护毛套餐",
      description: "基础洗护、护毛素、去浮毛、皮肤保湿护理",
      price: "¥158起",
    },
    {
      title: "猫咪低应激洗护",
      description: "独立猫区、低噪吹干、去浮毛、局部护理",
      price: "¥198起",
    },
    {
      title: "全身造型修剪",
      description: "洗护、造型设计、精修、护理报告",
      price: "¥268起",
    },
  ],
  petTypes: ["狗狗", "猫咪", "其他小宠"],
  gallery: [
    {
      title: "接待与零售前厅",
      image: "/assets/store-reception.png",
      alt: "高端宠物洗护店接待与零售前厅",
      description:
        "曲线接待台、护理产品陈列和可视玻璃分区，让到店第一眼更安心。",
    },
    {
      title: "水疗洗护区",
      image: "/assets/store-spa-wash.png",
      alt: "高端宠物洗护店水疗洗护区",
      description:
        "独立浴缸、恒温淋浴和分区清洁台，保持明亮、干净、低干扰。",
    },
    {
      title: "吹干造型区",
      image: "/assets/store-grooming.png",
      alt: "高端宠物洗护店吹干造型区",
      description:
        "低噪吹干、精修工具和多工位美容台，完成从梳理到造型的护理。",
    },
  ],
  visit: {
    storeName: "长沙岳麓店",
    hours: "周一至周日 10:00 - 20:30，节假日正常预约",
    address: "长沙市岳麓区岳麓大道158号云图108室",
    phoneText: "到店前请先预约确认，可通过门店电话或微信联系",
    note:
      "门店位于长沙市岳麓区岳麓大道158号云图108室。首次到店请携带疫苗记录；胆小宠物可提前预约安静时段。",
    places: ["岳麓大道", "云图", "社区入口", "停车区"],
  },
};
